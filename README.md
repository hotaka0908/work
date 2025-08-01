# 副業ロードマップAI

副業初心者を対象に、個人に合った副業プランをAIが自動生成し、習慣化・実行支援まで行うサブスクリプション型アプリです。

## 主な機能

### 🤖 AI副業診断
- ユーザープロフィールに基づく最適な副業プラン生成
- OpenAI GPT-4を活用したパーソナライズされたロードマップ

### 📋 タスク管理
- 週次タスクの自動生成
- 進捗管理とリマインダー機能
- 優先度別タスク分類

### 💬 AIチャット相談
- 24時間利用可能なAI副業コーチ
- モチベーション維持のサポート
- 実践的なアドバイス提供

### 📊 進捗可視化
- 詳細な成長ログ
- インタラクティブなグラフ表示
- モチベーション分析

### 💰 サブスクリプション管理
- 無料プラン（月5回AI相談）
- プレミアムプラン（月30回AI相談、全機能利用可能）
- RevenueCatによる課金管理

## 技術スタック

- **フロントエンド**: React Native + TypeScript
- **バックエンド**: Firebase
- **AI**: OpenAI GPT-4 API
- **課金管理**: RevenueCat
- **UI**: React Native Paper
- **チャート**: React Native Chart Kit
- **ナビゲーション**: React Navigation

## セットアップ

### 前提条件

- Node.js 18以上
- npm または yarn
- Expo CLI
- iOS Simulator または Android Emulator

### インストール

1. リポジトリをクローン
```bash
git clone <repository-url>
cd fukugyou-roadmap-ai
```

2. 依存関係をインストール
```bash
npm install
```

3. 環境変数を設定
```bash
cp .env.example .env
```

`.env`ファイルに以下の設定を追加：
- Firebase設定情報
- OpenAI API Key
- RevenueCat API Key

### Firebase設定

1. [Firebase Console](https://console.firebase.google.com/)でプロジェクトを作成
2. Authentication、Firestore、Hostingを有効化
3. 設定情報を`.env`ファイルに追加

### OpenAI設定

1. [OpenAI Platform](https://platform.openai.com/)でAPIキーを取得
2. `.env`ファイルの`OPENAI_API_KEY`に設定

### RevenueCat設定

1. [RevenueCat](https://www.revenuecat.com/)でアカウント作成
2. アプリ設定とプロダクト設定を完了
3. APIキーを`.env`ファイルに設定

## 開発

### アプリの起動

```bash
npm start
```

### iOS Simulatorで実行

```bash
npm run ios
```

### Android Emulatorで実行

```bash
npm run android
```

### Webブラウザで実行

```bash
npm run web
```

## プロジェクト構造

```
src/
├── components/          # 共通コンポーネント
│   └── navigation/      # ナビゲーション関連
├── screens/             # 画面コンポーネント
│   ├── auth/           # 認証関連画面
│   └── main/           # メイン機能画面
├── services/           # サービス層
│   ├── AuthContext.tsx # 認証コンテキスト
│   ├── SubscriptionContext.tsx # サブスク管理
│   ├── firebase.ts     # Firebase設定
│   └── openai.ts      # OpenAI API
├── types/              # TypeScript型定義
├── utils/              # ユーティリティ関数
├── hooks/              # カスタムフック
└── store/              # 状態管理
```

## 主要な画面

### 認証フロー
- `WelcomeScreen`: ウェルカム画面
- `LoginScreen`: ログイン画面
- `RegisterScreen`: 新規登録画面
- `ProfileSetupScreen`: プロフィール設定画面

### メイン機能
- `HomeScreen`: ダッシュボード
- `RoadmapScreen`: ロードマップ詳細
- `TasksScreen`: タスク管理
- `ChatScreen`: AIチャット
- `ProgressScreen`: 進捗レポート
- `SettingsScreen`: 設定画面
- `SubscriptionScreen`: サブスク管理

## デプロイ

### iOS App Store

```bash
expo build:ios
```

### Google Play Store

```bash
expo build:android
```

## ライセンス

このプロジェクトはMITライセンスの下で公開されています。

## サポート

質問やバグ報告は、Issuesページまでお願いします。