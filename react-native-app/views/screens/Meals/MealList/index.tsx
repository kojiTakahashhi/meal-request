import { MealInList } from '@/types/models/meal';

import {
    View,
    StyleSheet
} from 'react-native';

import { MealItem } from './MealItem';

type MealListProps = {
    mealList:MealInList[]
}

export const MealList = ({
    mealList
}:MealListProps) => {
    return (
        <View style={styles.container}>
            {mealList.map((meal) => (
                <MealItem key={meal.id} meal={meal} />
            ))}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});