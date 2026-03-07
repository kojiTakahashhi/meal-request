import { NavigationContainer } from '@react-navigation/native';

import { linking } from './linking';

type NavigationContainerWrapperProps = {
    children?:React.ReactNode;
}

export const NavigationContainerWrapper = ({
    children = (<></>)
}:NavigationContainerWrapperProps) => {
    return (
        <NavigationContainer linking={linking}>
            {children}
        </NavigationContainer>
    )
}

