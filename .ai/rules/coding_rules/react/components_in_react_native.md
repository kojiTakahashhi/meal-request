# React Native コンポーネント・タグ規約 (Tags)

**適用対象**: `**/*.tsx` コンポーネントファイル **読者**: AI エージェント /
開発者

React Native コンポーネントを扱う上での絶対的な前提条件です。

## HTMLタグの絶対禁止 (厳格)

- **MUST NOT**: 当プロジェクトは React Native プロジェクトであるため、JSX内で
  `<div>`, `<span>`, `<p>` などの Web 用 HTML
  タグを**絶対に使用してはいけません**。
- **MUST**: 必ず `<View>`, `<Text>` 等の React Native 用の Native
  コンポーネントを使用してください。
