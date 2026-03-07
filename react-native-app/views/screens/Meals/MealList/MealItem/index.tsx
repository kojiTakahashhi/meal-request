import {
    View,
    Text,
    StyleSheet
} from 'react-native';

import { MealInList } from '@/types/models/meal';

type MealItemProps = {
    meal:MealInList
}

export const MealItem = ({
    meal
}:MealItemProps) => {
    return (
        <View style={styles.container}>
            <View>
                <Text style={styles.mealName}>{meal.name}</Text>
            </View>
            <View>
                <View style={{flexDirection: 'row', gap: 4}}>
                    {meal.requestedBy.map((account, index) => (
                        <Text key={index} style={styles.accountIcon}>{account.icon}</Text>
                    ))}
                </View>
            </View>
            
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        padding: 10,
        borderColor: '#cccccc',
        borderBottomWidth: 1,
    },

    infoBox: {
        padding: 10,
    },

    mealName: {
        fontSize: 18,
        fontWeight: 'bold',
        opacity: 0.8,
    },
    accountIcon: {
        fontSize: 24,
    },
});