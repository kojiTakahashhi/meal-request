import type { DbIndexMeal, DbMeal } from "@/types/models/meal";
import type { ApiError, ApiResult } from "@/types/api";

import { supabaseGet } from "@/api/apiSystem/supabaseApi";

import { honoPost } from "@/api/apiSystem/honoApi";

export const mealApi = {
    index: async ({
        limit = 20,
    }): Promise<DbIndexMeal[]> => {
        const result: ApiResult<DbIndexMeal[]> = await supabaseGet<
            DbIndexMeal[]
        >({
            tableName: "meals_index",
            limit,
            selectFieldList: ["id", "user_id", "name", "created_at"],
            orderField: "created_at",
            orderAsc: false,
        });

        if (!result.isSuccess) {
            const apiError: ApiError = result;
            throw apiError;
        }

        return result.data;
    },

    show: async ({
        userId,
    }: {
        userId: string;
    }): Promise<DbMeal> => {
        const result: ApiResult<DbMeal[]> = await supabaseGet<DbMeal[]>({
            tableName: "meals_show",
            selectFieldList: [
                "id",
                "name",
                "description",
                "category_id",
                "image_url",
            ],
            limit: 1,
            whereObjectList: [ // これは本来必要ないものとするべき（dbの設定で抑えるので）
                { field: "user_id", method: "eq", value: userId },
            ],
        });

        if (!result.isSuccess) {
            const apiError: ApiError = result;
            throw apiError;
        }

        return result.data[0];
    },
    // update: async ({
    //     name,
    // }: {
    //     name: string;
    // }): Promise<void> => {
    //     return honoPost<void>({
    //         name,
    //         test: 8,
    //     })
    //         .then(() => {
    //             return;
    //         })
    //         .catch((error: ApiError) => {
    //             throw error;
    //         });
    // },
};
