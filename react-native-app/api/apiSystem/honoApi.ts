import { supabase } from "@/libs/supabase";
import type { ApiError, ApiResult } from "@/types/api";

const BASE_URL = "http://127.0.0.1:54321/functions/v1/api";

const honoRequest = async <T>({
    method,
    endpoint,
    data,
}: {
    method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
    endpoint: string;
    data?: Record<string, unknown>;
}): Promise<ApiResult<T>> => {
    const { data: { session } } = await supabase.auth.getSession();

    // アクセストークンがない場合はエラーになるのでガード
    if (!session?.access_token) {
        return {
            isSuccess: false,
            status: 401,
            message: "Unauthorized: No access token",
        };
    }

    const url = `${BASE_URL}${
        endpoint.startsWith("/") ? endpoint : `/${endpoint}`
    }`;

    const headers: Record<string, string> = {
        "Authorization": `Bearer ${session.access_token}`,
    };

    if (data) {
        headers["Content-Type"] = "application/json";
    }

    try {
        const res = await fetch(url, {
            method,
            headers,
            body: data ? JSON.stringify(data) : undefined,
        });

        if (res.ok) {
            // Hono APIが204 No Contentなどを返す場合の考慮
            const text = await res.text();
            const resData = text ? JSON.parse(text) : null;

            return {
                isSuccess: true,
                data: resData as T,
            };
        } else {
            const apiError: ApiError = {
                isSuccess: false,
                status: res.status,
                message: res.statusText,
            };
            throw apiError;
        }
    } catch (e: any) {
        // throwされたエラーをそのまま投げるか、ラップする
        if (e.isSuccess === false) throw e;

        const apiError: ApiError = {
            isSuccess: false,
            status: 500,
            message: e.message || "Unknown network error",
        };
        throw apiError;
    }
};

export const honoPut = async <T>({
    endpoint,
    data,
}: {
    endpoint: string;
    data: Record<string, unknown>;
}): Promise<ApiResult<T>> => {
    return honoRequest<T>({ method: "PUT", endpoint, data });
};

export const honoPost = async <T>({
    endpoint,
    data,
}: {
    endpoint: string;
    data: Record<string, unknown>;
}): Promise<ApiResult<T>> => {
    return honoRequest<T>({ method: "POST", endpoint, data });
};

export const honoDelete = async <T>({
    endpoint,
    data,
}: {
    endpoint: string;
    data?: Record<string, unknown>;
}): Promise<ApiResult<T>> => {
    return honoRequest<T>({ method: "DELETE", endpoint, data });
};
