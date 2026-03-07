export type AuthState = {
    isLoggedIn: boolean | undefined;
}

export type AuthAction = {
    actionName: 'login' | 'logout';
    isLoggedIn?: boolean;
}