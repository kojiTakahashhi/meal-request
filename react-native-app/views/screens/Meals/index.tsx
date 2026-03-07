import { 
    View, 
    Text, 
    Pressable,
    StyleSheet, 
    ScrollView 
} from 'react-native';

import { CategoryNavigation } from './CategoryNavigation';
import { MealAddButton } from './MealAddButton';

import { Category } from '@/types/models/category';

import { MealList } from './MealList';
import { MealInList } from '@/types/models/meal';

type MealsProps = {
}

export const Meals = ({}:MealsProps) => {

    const userName = "Taro Yamada";

    const isMyMenu = true;

    const categoryList:Category[] = [
        { id: 0, name: 'すべて' },
        { id: 1, name: 'メイン' },
        { id: 2, name: 'サイドメニュー' },
        { id: 3, name: 'デザート' },
        { id: 4, name: 'その他' },
    ];

    const mealList:MealInList[] = [
        {
            id: 1,
            name: 'カレー',
            requestedBy: [
                { id: 1, name: 'Hanako', icon: '👧' },
                { id: 2, name: 'Jiro', icon: '😺' }
            ],
        },
        {
            id: 2,
            name: '塩むすび',
            requestedBy: [
                { id: 3, name: 'Saburo', icon: '👦' }
            ],
        },
        {
            id: 3,
            name: '唐揚げ',
            requestedBy: [
                { id: 4, name: 'Yoko', icon: '😃' }
            ],
        },
        {
            id: 4,
            name: 'アイスクリーム',
            requestedBy: [
                { id: 5, name: 'Keiko', icon: '👹' }
            ],
        }
    ];

    return (
        <View style={styles.wholeView}>
            <View style={styles.menuHeader}>
                <Text style={{ fontWeight: 'bold' }}>{userName}のメニュー表</Text>
            </View>
            <ScrollView 
                style={styles.categoryScrollView} 
                contentContainerStyle={{ height: "100%"}}
                horizontal={true}
            >
                <CategoryNavigation categoryList={categoryList} />
            </ScrollView>
            <ScrollView 
                style={styles.mealsBox}
            >
                <MealList mealList={mealList} />
            </ScrollView>
            {isMyMenu && (
                <View style={styles.mealAddButtonWrapper}>
                    <MealAddButton />
                </View>
            )}
        </View>
    )
}


const styles = StyleSheet.create({
    wholeView: {
        backgroundColor: '#ffffff',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    menuHeader: {
        backgroundColor: '#eeeeee',
        width: '100%',
        flexShrink: 0,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },

    categoryScrollView: {
        flexShrink: 0,
        flexGrow: 0, // これがないとflexShrinkが効かない
        width: '100%',
        height: 50,
    },

    mealsBox: {
        flexGrow: 1,
        width: '100%',
    },

    mealAddButtonWrapper: {
        position: 'absolute',
        bottom: 30,
        right: 30,
    }
});