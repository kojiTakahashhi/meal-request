import { 
    createContext,
    type Dispatch,
    useContext,
    useReducer
} from 'react';

import type { 
    AuthState,
    AuthAction
} from '@/types/contexts/auth';

const initialState:AuthState = {
    isLoggedIn:undefined,
}

const useAuthContext = () => useContext(AuthContext);

export const useAuthGlobalHooks = () => {

    const [authState, setAuthState] = useAuthContext();

    const login = () => {
        setAuthState({
            actionName:'login',
        })
    }

    const logout = async () => {
        setAuthState({
            actionName:'logout',
        })
    }

    return {
        authState,
        login,
        logout
    }
}

const AuthContext = createContext<
    [AuthState,Dispatch<AuthAction>]
>([initialState,() => {}]);

export const AuthStore = ({ children }:any) => {

    const [state, dispatch] = useReducer((state:AuthState, action:AuthAction) => {        
        switch (action.actionName) {
            case 'login':
                return {
                    ...state,
                    isLoggedIn:true
                };

            case 'logout':
                return {
                    ...state,
                    isLoggedIn:false
                };
            default:
                return state
        }
    }, initialState);


    return (
        <AuthContext.Provider value={[state, dispatch]}>
            {children}
        </AuthContext.Provider>
    )
}

