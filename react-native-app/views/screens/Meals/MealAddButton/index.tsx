import {
    Text,
    Pressable,
    StyleSheet,
} from 'react-native';

import { ButtonWrapper } from '@/views/elements/ui/ButtonWrapper';

type MealAddButtonProps = {
}

export const MealAddButton = ({}:MealAddButtonProps) => {
    return (
        <ButtonWrapper 
            styleData={styles.mealAddButton}
        >
            <Text>追加</Text>
        </ButtonWrapper>
    )
}

const styles = StyleSheet.create({
    mealAddButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#dddddd',
        justifyContent: 'center',
        alignItems: 'center',
    },
});