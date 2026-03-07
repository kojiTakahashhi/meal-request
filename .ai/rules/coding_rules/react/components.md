# Components Conventions

**適用対象**: `**/*.tsx` コンポーネントファイル **読者**: AI エージェント /
開発者

このルール群は、本プロジェクトにおける React Native
コンポーネントの構造の厳格な規約を定義します。コンポーネントの新規作成や修正を行う際は、これらのルールに**必ず**従ってください。

## Rule 1: 1ファイル = 1コンポーネント (厳格)

- **MUST**: 1つの `.tsx`
  ファイルからは、メインとなるコンポーネントを正確に1つだけエクスポートしなければなりません。
- **MUST**:
  コンポーネントが肥大化した場合、または副次的なコンポーネントが必要になった場合は、別ファイルまたは別ディレクトリにサブコンポーネントとして切り出さなければなりません。

## Rule 2: 命名規則 (厳格)

- **コンポーネントファイル名**: PascalCase (例: `VideoOrderList.tsx`)
- **コンポーネントの識別子名**: ファイル名と一致する PascalCase
- **Props の型名**: `[コンポーネント名]Props` (例: `VideoOrderListProps`)
- **イベントの命名**: 受け取る側の `onHoge` や、定義する側の `handleHoge`
  といったUIイベントの命名規則は、[共通規約: 命名と基礎](../common/naming_and_basics.md)
  に準拠します。
- **カスタム Hooks**: `use[Role]Hooks` (例: `useVideoOrderDataHooks`)

## Rule 3: Props の定義と利用

- **MUST**: React の props を定義する際は、`interface` ではなく `type`
  のエイリアスを使用しなければなりません。
- **MUST**: コンポーネントの引数シグネチャ内で、直接 props
  を分割代入（Destructure）しなければなりません。`props.title`
  のようなアクセスは避けてください。
- **SHOULD**: 適切な場合は、分割代入時にデフォルト値を提供すべきです。
- **SHOULD**: 巨大なオブジェクトを丸ごと Props
  として渡すのを避け、必要なものだけを渡すか、コンポーネントの合成 (Composition)
  を検討してください。

```tsx
// Pattern Example: 分割代入と型定義
type ExampleComponentProps = {
    title: string;
    description?: string;
    onClick: () => void;
};

export const ExampleComponent = ({
    title,
    description = "",
    onClick,
}: ExampleComponentProps) => {
    // ...
};
```

## Rule 4: 状態とロジックの分離

- **MUST**:
  複雑なロジック（APIのデータフェッチ、複雑な状態管理など）は、専用のカスタムフック（例:
  `[コンポーネント名]Hooks.ts`）に抽出しなければなりません。
- **MUST**: システムレベルの UI
  状態（モーダル、アラート、オーバーレイなど）操作は、あらかじめ定義された以下の
  Context Hooks を通じて注入しなければなりません:
  - `useModal()`
  - `useAlert()`
  - `useDialog()`
  - `useFullScreenMask()`
- **MUST**: グローバルなテーマカラーは `useThemeColorHooks()`
  を使って注入しなければなりません。
