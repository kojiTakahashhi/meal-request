import { supabase } from "@/libs/supabase";

import type { ApiError, ApiResult } from "@/types/api";

type WhereObject = {
    method: 'eq' | 'neq'; // 随時追加
    field: string;
    value: any;
};

export const supabaseGet = async <T>({
    tableName,
    limit,
    selectFieldList = ['id','created_at'],
    orderField,
    orderAsc = true,
    whereObjectList = [],
}:{
    tableName: string;
    limit?: number;
    selectFieldList?: string[];
    orderField?: string;
    orderAsc?: boolean;
    whereObjectList?: WhereObject[];
}): Promise<ApiResult<T>> => {

    const selectFields = selectFieldList.join(', ');

    // この query は多様すぎるので、このように制御は難しい気がする。
    // それぞれでクエリを作ったほうが良いと思った。
    const query = supabase
        .from(tableName)
        .select(selectFields)
    ;

    if(orderField) {
        query.order(orderField, { ascending: orderAsc});
    }

    if(whereObjectList.length > 0) {
        whereObjectList.forEach((whereObject:WhereObject) => {
            if (whereObject.method === 'eq') {
                query.eq(whereObject.field, whereObject.value);
            }
        });
    }

    if(limit !== undefined) {
        query.limit(limit);
    }

    const { data, error } = await query;

    if (error) {
        // console.error(`Error fetching data from ${tableName}:`, error.message);
        const apiError: ApiError = {
            isSuccess: false,
            status: 500,
            message: error.message,
        };

        return apiError;
    }

    const apiSuccess: ApiResult<T> = {
        isSuccess: true,
        data: data as T,
    };

    return apiSuccess;        
}