import { 
    View,
    Text,
    StyleSheet
} from 'react-native';

import { Category } from '@/types/models/category';

type CategoryNavigationButtonProps = {
    category:Category
}

export const CategoryNavigationButton = ({
    category
}:CategoryNavigationButtonProps) => {

    return (
        <View style={styles.container}>
            <Text>{category.name}</Text>
        </View>
    )

}

const styles = StyleSheet.create({
    container: {
        flexShrink: 0,
        minWidth: 120,
        justifyContent: 'center',
        alignItems: 'center',
    },
});