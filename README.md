# 自費研.jp - 医療専門プラットフォーム

医療従事者向けのエンゲージメント機能を備えた医療情報プラットフォームです。

## 🚀 主要機能

### ✅ 実装済み機能

#### 1. コメント機能
- **記事ごとのコメントシステム**: 医師・看護師・メンバーが記事に感想や意見を投稿
- **返信機能**: 最大3階層までのネストしたディスカッション
- **認証システム**: 医師・看護師の認定マーク、専門分野表示
- **コメントへのいいね**: コメントの質を評価

#### 2. フォロー機能
- **ユーザーフォロー**: 医師・著者・専門家をフォロー
- **カテゴリフォロー**: 研究・技術・診療・イベント等のカテゴリをフォロー
- **フォロー管理**: マイページでフォロー中のユーザー・カテゴリを一括管理

#### 3. エンゲージメントUI
- **いいねボタン** (❤️): 記事への共感を表現
- **参考になったボタン** (👍): 記事の有用性を評価
- **応援ボタン** (👥): 著者・取り組みへの支援を表明
- **リアルタイム更新**: 各エンゲージメント数をリアルタイムで更新

#### 4. マイページ・通知システム
- **通知管理**: フォロー中の著者の新着記事、コメント返信、いいね通知
- **フォロー管理**: フォロー中のユーザー・カテゴリの一覧と解除
- **プロフィール**: ユーザー情報、専門分野、認証状況の表示

## 🛠️ 技術スタック

- **Frontend**: React 18 + TypeScript + Vite
- **UI Framework**: shadcn/ui + Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Hooks + Context
- **API Layer**: Mock API (本番環境では REST API に置換)
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📱 ページ構成とアクセス方法

### 主要ページ
- **ホーム** (`/`): 最新記事一覧、カテゴリフィルター、エンゲージメントUI
- **記事詳細** (`/article/:id`): 記事全文、エンゲージメント、コメントセクション
- **マイページ** (`/mypage`): 通知、フォロー管理、プロフィール設定

### 🧭 ナビゲーション方法

#### ヘッダーから
- **ロゴ「自費研.jp」**: クリックでホームページに戻る
- **「ホーム」メニュー**: ホームページに移動
- **「マイページ」メニュー**: マイページに移動
- **通知ベル🔔**: マイページの通知タブに移動（未読数バッジ付き）
- **ユーザーアイコン👤**: マイページに移動

#### ページ内から
- **記事カード**: クリックで記事詳細ページに移動
- **カテゴリタグ**: 各カテゴリの横にフォローボタン
- **著者名**: 著者の横にフォローボタン

## 🔧 開発・ビルド

```bash
# 開発サーバー起動
npm run dev

# 開発用ビルド
npm run build:dev

# 本番用ビルド  
npm run build

# プレビュー
npm run preview

# リント
npm run lint
```

## 📊 データ構造

### 主要エンティティ
- **User**: ユーザー情報（医師・看護師・メンバー、認証状況、専門分野）
- **Article**: 記事（タイトル、内容、著者、カテゴリ、エンゲージメント数）
- **Comment**: コメント（内容、著者、返信関係、いいね数）
- **Follow**: フォロー関係（ユーザー間、ユーザー-カテゴリ間）
- **Notification**: 通知（新着記事、コメント返信、いいね等）
- **UserEngagement**: エンゲージメント（いいね、参考になった、応援）

## 🚀 将来の拡張機能

### 計画中の機能
- **有料会員限定コメント**: 専門性の高い議論を促進
- **医師同士の意見交換ルーム**: 匿名・実名対応のクローズド議論
- **ライブディスカッション**: イベント・症例検討のリアルタイムコメント
- **投稿ランキング・バッジ制度**: 良質なコメント・発信の可視化
- **認定医師・公認ユーザー制度**: 医師資格・実績に応じた認証マーク

## 📝 使用方法

### 基本的な流れ
1. **記事閲覧**: ホームページで記事一覧を確認
2. **エンゲージメント**: いいね・参考になった・応援ボタンで反応
3. **フォロー**: 興味のある著者・カテゴリをフォロー
4. **コメント**: 記事詳細ページでディスカッションに参加
5. **通知確認**: マイページで新着情報をチェック

---

## Development Setup

### Prerequisites
- Node.js & npm - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Quick Start
```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm i

# Start development server
npm run dev
```

### Technologies Used
- Vite
- TypeScript  
- React
- shadcn-ui
- Tailwind CSS

### Deployment
Simply open [Lovable](https://lovable.dev/projects/f6a2c569-674a-4513-a893-cd7056429462) and click on Share → Publish.

### Custom Domain
To connect a domain, navigate to Project → Settings → Domains and click Connect Domain.
Read more: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
