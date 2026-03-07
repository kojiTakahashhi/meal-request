import { View, Text } from 'react-native';

type UnAuthProps = {
}

export const UnAuth = ({}:UnAuthProps) => {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>未認証。そんなはずない</Text>
        </View>
    )
}

