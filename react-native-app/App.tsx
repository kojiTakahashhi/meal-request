import { NavigationContainerWrapper } from '@/navigation/NavigationContainerWrapper';
import { Navigation } from '@/navigation/Navigation';

import { GlobalContext } from "@/contexts"

import { AuthContainer } from "./AuthContainer"

export const App = () => {
    return (
        <NavigationContainerWrapper> 
            <GlobalContext>
                <AuthContainer>
                    <Navigation />
                </AuthContainer>
            </GlobalContext>
        </NavigationContainerWrapper>
    )
}
