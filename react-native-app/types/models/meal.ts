export type MealInList = {
    id: number;
    name: string;
    requestedBy: {
        id: number;
        name: string;
        icon: string;
    }[];
}

export type DbIndexMeal = {
    id: number;
    name: string;
}

export type DbMeal = {
    id: number;
    name: string;
    description: string | null;
    categoryId: number | null;
    imageUrl: string | null;
}