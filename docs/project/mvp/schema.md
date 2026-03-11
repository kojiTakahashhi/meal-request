# MVP データベーススキーマ設計 (Supabase)

Geminiとの過去のディスカッション（"The Supabase Way"）に基づき、Sync
Hellを防ぐためのUUIDベースの設計と、アプリ内コンテキストに合わせたテーブル名（`accounts`等）を採用します。

## 1. `accounts` (ユーザープロフィール)

Supabase Auth (`auth.users`)
と1:1で紐づく、アプリ内でのユーザー情報を管理するテーブル。"User"という予約語や曖昧さを避けるため
`accounts` (または profiles) とする。

| カラム名     | 型          | 制約                                   | 説明                         |
| :----------- | :---------- | :------------------------------------- | :--------------------------- |
| `id`         | uuid        | PRIMARY KEY, REFERENCES auth.users(id) | Auth側と紐づくID             |
| `family_id`  | uuid        | REFERENCES families(id)                | 所属する家族（グループ）のID |
| `name`       | text        | NOT NULL                               | アプリ上での表示名           |
| `created_at` | timestamptz | DEFAULT now()                          | 作成日時                     |

## 2. `families` (家族グループ)

拡張性担保のためのグループテーブル。

| カラム名     | 型          | 制約                                    | 説明                   |
| :----------- | :---------- | :-------------------------------------- | :--------------------- |
| `id`         | uuid        | PRIMARY KEY, DEFAULT uuid_generate_v4() | 家族グループの一意なID |
| `name`       | text        | NOT NULL                                | グループ名             |
| `created_at` | timestamptz | DEFAULT now()                           | 作成日時               |

## 3. `meal_categories` (カテゴリー・タグ)

料理の分類。UI上はアイコン絵文字などで表現し、写真がなくても華やかに見せる工夫をする。

| カラム名    | 型   | 制約                                    | 説明                                 |
| :---------- | :--- | :-------------------------------------- | :----------------------------------- |
| `id`        | uuid | PRIMARY KEY, DEFAULT uuid_generate_v4() | カテゴリーID                         |
| `name`      | text | NOT NULL                                | カテゴリー名（例: メイン、副菜）     |
| `icon_name` | text |                                         | UIで表示するアイコンや絵文字の識別子 |

## 4. `meals` (料理のレパートリー)

各自のレパートリー（パパのカレー等）。

| カラム名      | 型          | 制約                                    | 説明               |
| :------------ | :---------- | :-------------------------------------- | :----------------- |
| `id`          | uuid        | PRIMARY KEY, DEFAULT uuid_generate_v4() | メニューID         |
| `account_id`  | uuid        | NOT NULL, REFERENCES accounts(id)       | 誰のレパートリーか |
| `title`       | text        | NOT NULL                                | 料理名             |
| `category_id` | uuid        | REFERENCES meal_categories(id)          | カテゴリー（任意） |
| `created_at`  | timestamptz | DEFAULT now()                           | 登録日時           |

## 5. `meal_requests` (「食べたい！」の投票状態)

「現在リクエスト中」の状態を表すテーブル。

| カラム名                                                         | 型          | 制約                                    | 説明                             |
| :--------------------------------------------------------------- | :---------- | :-------------------------------------- | :------------------------------- |
| `id`                                                             | uuid        | PRIMARY KEY, DEFAULT uuid_generate_v4() | リクエストID                     |
| `meal_id`                                                        | uuid        | NOT NULL, REFERENCES meals(id)          | どのメニューに対するリクエストか |
| `account_id`                                                     | uuid        | NOT NULL, REFERENCES accounts(id)       | 誰がリクエストしたか             |
| `created_at`                                                     | timestamptz | DEFAULT now()                           | 投票日時                         |
| _(※ `meal_id` と `account_id` の組み合わせで UNIQUE 制約を想定)_ |             |                                         |                                  |

## 6. `cooking_logs` (「作った」履歴)

料理を作った実行ログ。このログが作られた際に `meal_requests`
を削除（リセット）する。

| カラム名        | 型          | 制約                                    | 説明                           |
| :-------------- | :---------- | :-------------------------------------- | :----------------------------- |
| `id`            | uuid        | PRIMARY KEY, DEFAULT uuid_generate_v4() | ログID                         |
| `meal_id`       | uuid        | NOT NULL, REFERENCES meals(id)          | 作ったメニュー                 |
| `account_id`    | uuid        | NOT NULL, REFERENCES accounts(id)       | 作った人                       |
| `request_count` | integer     | DEFAULT 0                               | 消化したリクエスト数（記録用） |
| `created_at`    | timestamptz | DEFAULT now()                           | 作った日時                     |

---

## 運用・制約のメモ (MVP用アーキテクチャ)

- **データの分離とセキュリティ**: RLS (Row Level Security) は原則使用しない。
  - **Read (GET)**:
    フロントエンドからの直接取得は、権限設定を施した**View経由**で行う。
  - **Write (POST/PUT/DELETE)**: データ操作はすべて**Supabase Edge
    Functions経由**で行い、コード内でAuth確認とバリデーションを担保する。
- **リクエストのリセット処理**: 「作った」ボタンを押した時、`cook_logs`
  へのINSERTに加え、その `meal_id` に紐づく `meal_requests`
  テーブルのレコードを物理削除する（=
  リセット）。この一連のトランザクション処理も Edge Functions 側で実行する。
