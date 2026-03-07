export type ApiError = {
    isSuccess: false;
    status: number;
    message: string;
}

export type ApiSuccess<T> = {
    isSuccess: true;
    data: T;
}

export type ApiResult<T> = 
    | ApiError
    | ApiSuccess<T>;