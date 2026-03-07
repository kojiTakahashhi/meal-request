import { View, Text, StyleSheet } from 'react-native';

type SettingsProps = {
}

export const Settings = ({}:SettingsProps) => {
    return (
        <View style={styles.view}>
            <Text>settings screen</Text>
        </View>
    )
}


const styles = StyleSheet.create({
    view: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
});