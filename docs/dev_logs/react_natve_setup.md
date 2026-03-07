# react native setup ログ

```
npx create-expo-app@latest react-native-app -t blank-typescript
```

で作成

expo router の暗示的ルーティングをやりたくないので blank で設定

## app.json の識別子修正
app.json を以下で修正

```json
{
  "expo": {
    "name": "meal-request",      // ホーム画面に表示される名前
    "slug": "meal-request",      // Expo内でのURL識別子
    "scheme": "meal-request",    // 前述のディープリンク用スキーム
    "ios": {
      "bundleIdentifier": "com.koji_takahashi.mealrequest" // AppleのApp ID
    },
    "android": {
      "package": "com.koji_takahashi.mealrequest" // Google Playのパッケージ名
    },
    "scheme": "meal-request" // ← ディープリンク用（必須）
  }
}
```


## パッケージインストール

### npx expo install って？ npm install ではないの？
別ファイル参照


```sh
npx expo install typescript @types/react @types/react-native
```
typescript 環境のインストール


```sh
npx expo install @supabase/supabase-js
```

### expo-secure-store

```sh
npx expo install expo-secure-store
```

一言で言うと：「金庫」です。

役割: データを暗号化して保存します。

技術的な裏側:

iOS: Keychain（キーチェーン）を使います。

Android: Keystore（キーストア）システムを使います。

なぜ必要？:

Supabaseでログインすると「セッション情報（アクセストークン）」が発行されます。これが盗まれると、他人があなたになりすませてしまいます。

Webならブラウザが守ってくれますが、アプリでは自分で守る必要があります。平文保存（AsyncStorage）は危険なので、この「金庫」に入れて、アプリ起動時に取り出してログイン状態を復元します。

### react-native-url-polyfill

```sh
npx expo install react-native-url-polyfill
```

一言で言うと：「通訳（パッチ）」です。

役割: React Native環境に、Web標準の URL や URLSearchParams という機能を強制的に追加します。

なぜ必要？:

Supabaseのライブラリ（supabase-js）は、「ここはWebブラウザだ」と思って作られています。そのため、内部で new URL(...) という処理を多用します。

React NativeのJavaScriptエンジン（Hermes）も進化していますが、URLの解析処理などで微妙な挙動の違いや未実装部分があり、これがないとSupabaseが通信しようとした瞬間にエラーで落ちることがあります。

「お守り」として入れておくのが現在のベストプラクティスです。

### react-native-safe-area-context

```sh
npx expo install react-native-url-polyfill
```

一言で言うと：「iPhoneのノッチ（切り欠き）対策」です。

役割: 画面の「安全に描画できる領域（Safe Area）」を計算して教えてくれます。

なぜ必要？:

最近のスマホは画面上部にカメラの切り欠きがあったり、下部にホームバー（細い線）があったりします。

これがないと、ヘッダーの文字がノッチに被って読めなくなったり、ボタンがホームバーと重なって押せなくなったりします。

React Navigation が画面を描画する際に、このライブラリを使って自動的に余白（パディング）を調整します。

### react-native-screens

```sh
npx expo install react-native-screens
```


一言で言うと：「画面描画の高速化エンジン」です。

役割: React Nativeの「画面（View）」を、OS標準のネイティブな画面部品に変換します。

iOS: UIViewController

Android: Fragment / Activity

なぜ必要？:

通常、React Nativeの画面遷移はJavaScriptだけで頑張って描画しようとしますが、画面が重なるとメモリを食います。

これを入れると、裏にある（見えていない）画面のメモリをOSレベルで効率的に管理してくれるため、アプリの動作が圧倒的に軽くなります。

React Navigation を使うなら必須の依存関係です。

1. これがない場合（従来のJSベースの遷移）
react-native-screens を使わない場合、React Native の画面遷移は、実は**「ただの巨大な View の積み重ね」**です。

A画面 から B画面 に遷移すると、A画面の上にB画面が絶対配置（position: absolute）で重なります。

さらに C画面 に行くと、その上に乗ります。

問題点:

見えていない A画面や B画面も、メモリ上で「生きて」います。

中身の画像やテキストも描画計算され続けています。

階層が深くなると（例えば10画面進むと）、スマホのメモリがパンパンになり、動作がカクつき始めます。

2. これがある場合（Native Screens の導入）
react-native-screens を入れると、React Native の View を、OS（iOS/Android）が持っている**「本物の画面管理システム」**に変換します。

仕組み:

iOS: UIView ではなく、UIViewController に変換します。

Android: ただの ViewGroup ではなく、Fragment に変換します。

最大のメリット「Detach（切り離し）」:

A → B と遷移した瞬間、**見えなくなった A画面の描画を完全に停止（Detach）**させます。

OSに対して「この画面は今見えてないから、リソース食わせなくていいよ」と伝えます。

戻るボタンを押した時だけ、瞬時に A画面を再接続（Attach）します。

これにより、**「100画面遷移しても、メモリ消費量はほぼ1画面分」**という、ネイティブアプリ本来の効率的な動きが実現できるのです。


### react navigation 関連

```sh
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
```

@react-navigation/native: コア機能（履歴管理、リンク機能など）。

@react-navigation/native-stack: 遷移アニメーションUIを提供

@react-navigation/bottom-tabs: タブ系遷移の状態維持、メモリ管理などのUIを提供。（bottom に限定とかではない）


* @react-navigation/bottom-tabsについて


### expo-linking

```sh
npx expo install expo-linking
```

routing の設定で、'myapp://' となるところは開発中の expo 環境だと不定で毎回変わる。
なので、それを定数として書かなくてよくなるパッケージ。

Supabaseなどの外部認証プロバイダーに「リダイレクトURL」を渡す際、開発環境（Expo Go）と本番環境でURLを使い分ける必要がありますが、expo-linking ならコードを書き換えずに自動対応できます

元のコード
```ts
import { Linking, Platform } from 'react-native';

const url = Platform.select({
  ios: 'myapp://login',
  android: 'myapp://login',
  // Expo Goで動かすときは IPアドレスを手書きしないといけない...
  default: 'exp://192.168.1.10:8081/--/login' 
});
```

使用後
```ts
import * as Linking from 'expo-linking';

// 環境（Expo Go, Web, 本番）に合わせて勝手に正解を出してくれる
const url = Linking.createURL('/login');
```

### react-dom react-native-web
```sh
npx expo install react-dom react-native-web
```
expo web を使うためのやつ