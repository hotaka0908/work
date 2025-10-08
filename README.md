# 副業ロードマップAI

> 副業初心者を対象に、個人に合った副業プランをAIが自動生成し、習慣化・実行支援まで行うサブスクリプション型モバイルアプリ

[![TypeScript](https://img.shields.io/badge/TypeScript-5.1-blue)](https://www.typescriptlang.org/)
[![React Native](https://img.shields.io/badge/React%20Native-0.73-61dafb)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-50-000020)](https://expo.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-10-ffca28)](https://firebase.google.com/)

## 🎯 コンセプト

副業を始めたいけど何から始めればいいか分からない初心者向けに、AIがあなた専用の副業ロードマップを作成。タスク管理、進捗可視化、AIコーチングで副業成功まで伴走します。

## ✨ 主な機能

### 🤖 AI副業診断
- ユーザープロフィール（職業、スキル、利用可能時間、目標収入）に基づく最適な副業プラン生成
- OpenAI GPT-4を活用した完全パーソナライズされたロードマップ
- 実現可能なステップバイステップの計画

### 📋 スマートタスク管理
- AIが週次タスクを自動生成
- 優先度別のタスク分類
- 進捗管理とリマインダー機能
- 完了率の追跡

### 💬 24/7 AIチャット相談
- 24時間利用可能なAI副業コーチ
- モチベーション維持のサポート
- 実践的なアドバイスとトラブルシューティング
- よくある質問への即答

### 📊 進捗可視化
- インタラクティブなグラフで成長を可視化
- タスク完了率の推移
- モチベーションレベルの記録
- 詳細な成長ログ

### 💰 柔軟なサブスクリプション
- **無料プラン**: 月5回のAI相談
- **プレミアムプラン**: 月30回のAI相談 + 全機能フルアクセス
- RevenueCatによる安全な課金管理

## 🛠️ 技術スタック

### フロントエンド
- **React Native 0.73** + **TypeScript 5.1**
- **Expo 50** - クロスプラットフォーム開発
- **React Navigation 6** - ナビゲーション
- **React Native Paper** - マテリアルデザインUI
- **React Native Chart Kit** - データ可視化

### バックエンド
- **Firebase Authentication** - ユーザー認証
- **Firestore** - NoSQLデータベース
- **OpenAI GPT-4 API** - AI機能

### その他
- **RevenueCat** - サブスクリプション管理
- **Expo Constants** - 環境変数管理

## 🚀 セットアップ

### 前提条件

- **Node.js** 18以上
- **npm** または **yarn**
- **Expo CLI**
- **iOS Simulator** または **Android Emulator**

### クイックスタート

1. **リポジトリをクローン**
```bash
git clone https://github.com/yourusername/fukugyou-roadmap-ai.git
cd fukugyou-roadmap-ai
```

2. **依存関係をインストール**
```bash
npm install
```

3. **環境変数を設定**
```bash
cp .env.example .env
```

`.env`ファイルを編集して、以下の情報を設定してください：
- Firebase設定情報
- OpenAI API Key
- RevenueCat API Key

**詳細な設定手順は [`SETUP_GUIDE.md`](./SETUP_GUIDE.md) を参照してください。**

### 🔑 必須設定

#### 1. Firebase設定

1. [Firebase Console](https://console.firebase.google.com/) でプロジェクトを作成
2. Authentication（メール/パスワード）を有効化
3. Firestore Database を作成
4. プロジェクト設定からAPIキーなどを取得し`.env`に設定

#### 2. OpenAI設定

1. [OpenAI Platform](https://platform.openai.com/) でAPIキーを取得
2. `.env`の`OPENAI_API_KEY`に設定

#### 3. RevenueCat設定（オプション）

1. [RevenueCat](https://www.revenuecat.com/) でアカウント作成
2. iOS/Androidアプリを設定
3. APIキーを`.env`に設定

> ⚠️ **セキュリティ**: `.env`ファイルは絶対にGitにコミットしないでください！

## 💻 開発

### アプリの起動

```bash
npm start
```

その後、Expoの開発サーバーが起動します：
- **i** - iOS Simulatorで実行
- **a** - Android Emulatorで実行
- **w** - Webブラウザで実行

または個別に実行：

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

### テスト実行

```bash
npm test
```

### リント

```bash
npm run lint
```

### TypeScriptの型チェック

```bash
npx tsc --noEmit
```

## 📁 プロジェクト構造

```
fukugyou-roadmap-ai/
├── src/
│   ├── components/              # 共通コンポーネント
│   │   ├── common/              # 汎用コンポーネント
│   │   └── navigation/          # ナビゲーション
│   ├── screens/                 # 画面コンポーネント
│   │   ├── auth/                # 認証関連画面
│   │   │   ├── WelcomeScreen.tsx
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── RegisterScreen.tsx
│   │   │   └── ProfileSetupScreen.tsx
│   │   └── main/                # メイン機能画面
│   │       ├── HomeScreen.tsx
│   │       ├── RoadmapScreen.tsx
│   │       ├── TasksScreen.tsx
│   │       ├── ChatScreen.tsx
│   │       ├── ProgressScreen.tsx
│   │       ├── SettingsScreen.tsx
│   │       └── SubscriptionScreen.tsx
│   ├── services/                # サービス層
│   │   ├── AuthContext.tsx      # 認証管理
│   │   ├── SubscriptionContext.tsx  # サブスク管理
│   │   ├── firebase.ts          # Firebase設定
│   │   └── openai.ts            # OpenAI API
│   ├── types/                   # TypeScript型定義
│   ├── utils/                   # ユーティリティ関数
│   └── __tests__/               # テストファイル
├── .env.example                 # 環境変数テンプレート
├── app.json                     # Expo設定
├── package.json
├── tsconfig.json
├── SETUP_GUIDE.md              # 詳細セットアップガイド
└── UPGRADE_PLAN.md             # アップグレード計画
```

## 🎨 主要な画面フロー

### 認証フロー
1. **WelcomeScreen** - アプリの紹介
2. **LoginScreen** / **RegisterScreen** - ログイン/新規登録
3. **ProfileSetupScreen** - 初回プロフィール設定

### メインフロー
1. **HomeScreen** - ダッシュボード（ロードマップ概要、タスク状況）
2. **RoadmapScreen** - 詳細なロードマップ表示
3. **TasksScreen** - 週次タスク管理
4. **ChatScreen** - AIコーチとのチャット
5. **ProgressScreen** - 進捗レポートとグラフ
6. **SettingsScreen** - アカウント設定
7. **SubscriptionScreen** - サブスク管理

## 🔧 トラブルシューティング

### よくある問題

**Q: アプリが起動しない**
- `.env`ファイルが正しく設定されているか確認
- `npm install`を再実行
- `npx expo start --clear`でキャッシュをクリア

**Q: Firebase接続エラー**
- Firebase設定が`.env`に正しく記載されているか確認
- Firebase ConsoleでAuthentication、Firestoreが有効化されているか確認

**Q: OpenAI APIエラー**
- APIキーが有効か確認
- API利用制限に達していないか確認

詳細は[SETUP_GUIDE.md](./SETUP_GUIDE.md)を参照してください。

## 📦 ビルドとデプロイ

### iOS App Store

```bash
eas build --platform ios
```

### Google Play Store

```bash
eas build --platform android
```

> 詳細は[Expo EAS Build](https://docs.expo.dev/build/introduction/)を参照

## 🤝 コントリビューション

プルリクエストを歓迎します！大きな変更の場合は、まずIssueで議論してください。

## 📄 ライセンス

このプロジェクトは[MITライセンス](./LICENSE)の下で公開されています。

## 📞 サポート

- **バグ報告**: [Issues](https://github.com/yourusername/fukugyou-roadmap-ai/issues)
- **機能リクエスト**: [Issues](https://github.com/yourusername/fukugyou-roadmap-ai/issues)
- **質問**: [Discussions](https://github.com/yourusername/fukugyou-roadmap-ai/discussions)

---

Made with ❤️ using React Native, TypeScript, and OpenAI GPT-4
