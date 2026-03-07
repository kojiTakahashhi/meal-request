import { useEffect,useRef } from 'react';

import { useAuthGlobalHooks } from '@/contexts/auth';

import { supabase } from '@/libs/supabase';

type AuthContainerProps = {
    children:React.ReactNode;
}

export const AuthContainer = ({
    children
}:AuthContainerProps) => {

    const { login, logout } = useAuthGlobalHooks();

    const initializedRef = useRef(false);

    useEffect(() => {

        if (initializedRef.current) return;

        initializedRef.current = true;

        // 1. 初期セッションチェック
        supabase.auth.getSession()
        .then(({ data: { session } }) => {
            if (session) {
                login();
            }else{
                // anonymous サインインを試みる
                supabase.auth.signInAnonymously()
                .then(({ data, error }) => {
                    if (error) {
                        // 匿名ログイン失敗
                        // ここに入ることは想定していない
                    } else {
                        // data.user に匿名ユーザー情報が入る
                        data;
                        login();
                    }
                })
            }
        })

        // 2. 認証状態の監視（ログイン・ログアウトを検知）
        const { data: { subscription } } = 
            supabase.auth.onAuthStateChange((_event, session) => {
                if (session) {
                    login();
                }else{
                    // ここに入ることは想定していない
                    logout();
                }
            })

        
        return () => {
            // クリーンアップ
            // 購読の解除
            subscription.unsubscribe();
        }

    }, []);

    return (
        <>{children}</>
    )
}


