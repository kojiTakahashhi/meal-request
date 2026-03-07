import { useAuthGlobalHooks } from '@/contexts/auth';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { UnAuth } from '@/views/screens/UnAuth';
import { Loading } from '@/views/screens/Loading';
import { Meals } from '@/views/screens/Meals';
import { Settings } from '@/views/screens/Settings';

import { Text } from 'react-native';

// 画面構成のみを定義する
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const MainScreen = () => {
    return (
        <Tab.Navigator 
            initialRouteName='meals'
            screenOptions={{ headerShown: false }}
        >
            <Tab.Screen name="meals" component={Meals} />
            <Tab.Screen name="settings" component={Settings} />
        </Tab.Navigator>
    )
}

type NavigationProps = {
}

export const Navigation = ({}:NavigationProps) => {

    const { authState } = useAuthGlobalHooks();

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {authState.isLoggedIn === undefined && (
                <Stack.Screen name="loading" component={Loading} />
            )}
            {authState.isLoggedIn === false && (
                <Stack.Screen name="unAuth" component={UnAuth} />
            )}
            {authState.isLoggedIn === true && (
                <Stack.Screen name="main" component={MainScreen} />
            )}
        </Stack.Navigator>
    )
}


