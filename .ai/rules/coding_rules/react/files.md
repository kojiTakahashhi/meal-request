# Files and Exports Conventions

**適用対象**: `**/*.ts`, `**/*.tsx`
**読者**: AI エージェント / 開発者

このルール群は、本プロジェクトにおける標準的なファイル構成とエクスポートステートメントについて規定します。

## Rule 1: エクスポート (厳格)
- **MUST NOT**: `export default` （デフォルトエクスポート）は使用してはいけません。
- **MUST**: 必ず Named Exports （名前付きエクスポート、例: `export const ComponentName = ...`）のみを使用しなければなりません。

## Rule 2: コンポーネントファイルの基本構造
- **単一ファイルのコンポーネント**: ファイル名は `ComponentName.tsx` (PascalCase) とします。
- **複雑なコンポーネントのディレクトリ構成**: 専用のフックやサブコンポーネントを持つ場合は以下の構成とします:
  - `ComponentName` という名前のディレクトリを作成する。
  - メインのコンポーネントのロジックは `ComponentName/index.tsx` の内部に配置する。
  - 関連するフックは `ComponentName/componentNameHooks.ts` または `[LogicRole]Hooks.ts` に配置する。
