# React Native コーディング規約 (Index)

React Native を用いたフロントエンド（アプリ）実装における規約の目次です。
実際の詳細なルールについては、以下の各ファイルを参照してください。

## 📖 ルール一覧

- **[コンポーネント実装の規約](components.md)**
  1ファイル1コンポーネントの原則、命名規則（PascalCase）、Props（typeエイリアスと分割代入の使用）、および状態とロジックの分離（Hooksへの抽出）について。
- **[ファイルとエクスポートの規約](files.md)** Named
  Exports（デフォルトエクスポートの禁止）および複雑なコンポーネントのディレクトリ構成について。
- **[React Hooksの規約](hooks.md)**
  Hooksルールの厳守、`useState`使用時の明示的な型指定（Generics）、カスタムHooksの命名規則（`use[Role]Hooks`）について。
- **[HTMLタグの絶対禁止](components_in_react_native.md)** React
  NativeプロジェクトにおけるWeb用HTMLタグ（`div`,
  `span`など）の使用禁止と、Nativeコンポーネント（`View`,
  `Text`など）の強制について。
- **[React Native専用スタイリング規約](styling_in_react_native.md)** React
  Nativeプロジェクト特有のスタイリングルール。Web用のCSS（styled-components等）ではなく、インラインスタイルの回避と、共通UIコンポーネントや`StyleSheet.create`を使用する原則について。
