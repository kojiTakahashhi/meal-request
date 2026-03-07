import * as Linking from 'expo-linking'; 

// これはあくまで Screen に path を紐づけるための設定で、必ずしも必要ではない
// screens に実際の screen がなくてもOK

export const linking = {
    // 自動でスキーム (meal-request://) を取得します
    prefixes: [Linking.createURL('/')],
    
    config: {
        screens: {
            // ログイン後 (タブの中身へのマッピング)
            meals: 'meals',       // meal-request://meals
            settings: 'settings', // meal-request://settings
        },
    },
};