import { View, Text, StyleSheet } from 'react-native';

export const Loading = () => {
    return (
        <View style={styles.view}>
            <Text></Text>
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