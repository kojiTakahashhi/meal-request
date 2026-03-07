import type { 
    FC,
    ReactNode,
    JSX
} from 'react';

import { AuthStore } from './auth'


export const GlobalContext = ({children}:any) => {

    const CombinedComponents:FC<StoreComponentProps> = combineComponents([
        AuthStore,
    ])

    return (
        <>
            <CombinedComponents>
                {children}
            </CombinedComponents>
        </>
    )
    
}


/**
 * コンポーネントを入れ子にしてまとめる
 * 参考元：https://medium.com/front-end-weekly/how-to-combine-context-providers-for-cleaner-react-code-9ed24f20225e
 */
type StoreComponentProps = {
    children?:ReactNode;
}

const combineComponents = (components: FC<StoreComponentProps>[]): FC => {
    return components.reduce(
        (AccumulatedComponents, CurrentComponent) => {

            const wrappedComponent = ({children}: StoreComponentProps): JSX.Element => {
                return (
                    <AccumulatedComponents>
                        <CurrentComponent>{children}</CurrentComponent>
                    </AccumulatedComponents>
                );
            };

            return wrappedComponent;

        },
        ({ children }: StoreComponentProps) => <>{children}</>,
    );
};

