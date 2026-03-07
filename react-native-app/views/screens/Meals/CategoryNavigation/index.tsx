import { View, StyleSheet } from 'react-native';

import { Category } from '@/types/models/category';
import { CategoryNavigationButton } from './CategoryNavigationButton';

type CategoryNavigationProps = {
    categoryList: Category[];
}

export const CategoryNavigation = ({
    categoryList
}:CategoryNavigationProps) => {

    return (
        <View style={styles.categoriesNavigation}>
            {categoryList.map((category) => (
                <CategoryNavigationButton key={category.id} category={category} />
            ))}
        </View>
    )
}


const styles = StyleSheet.create({
    categoriesNavigation: {
        backgroundColor: '#dddddd',
        height: "100%",
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
});