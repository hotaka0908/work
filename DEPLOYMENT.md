# デプロイガイド

副業ロードマップAIアプリのデプロイ手順について説明します。

## 準備

### 1. 環境変数の設定

本番環境用の環境変数を設定してください：

```env
# Firebase Production Configuration
FIREBASE_API_KEY=your_production_api_key
FIREBASE_AUTH_DOMAIN=your_production_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_production_project_id
FIREBASE_STORAGE_BUCKET=your_production_project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_production_sender_id
FIREBASE_APP_ID=your_production_app_id

# OpenAI Production Configuration
OPENAI_API_KEY=your_production_openai_key

# RevenueCat Production Configuration
REVENUECAT_API_KEY_IOS=your_production_ios_key
REVENUECAT_API_KEY_ANDROID=your_production_android_key
```

### 2. Firebase セットアップ

1. **本番用Firebaseプロジェクトの作成**
   ```bash
   # Firebase CLIのインストール
   npm install -g firebase-tools
   
   # Firebaseにログイン
   firebase login
   
   # プロジェクトの初期化
   firebase init
   ```

2. **Firestoreのセキュリティルール**
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       // Users can only access their own data
       match /users/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
       
       // Roadmaps can be read/written by the owner
       match /roadmaps/{roadmapId} {
         allow read, write: if request.auth != null && 
           resource.data.userId == request.auth.uid;
       }
       
       // Tasks can be read/written by the owner
       match /tasks/{taskId} {
         allow read, write: if request.auth != null && 
           resource.data.userId == request.auth.uid;
       }
       
       // Chat sessions can be read/written by the owner
       match /chatSessions/{sessionId} {
         allow read, write: if request.auth != null && 
           resource.data.userId == request.auth.uid;
       }
     }
   }
   ```

3. **Authenticationの設定**
   - Email/Password認証を有効化
   - 必要に応じてソーシャルログインを設定

### 3. RevenueCat セットアップ

1. **プロダクトの設定**
   - App Store Connect / Google Play Consoleでアプリ内課金商品を作成
   - RevenueCatで対応するプロダクトを設定

2. **Webhook の設定**
   - RevenueCatのWebhookをFirebase Functionsに設定
   - サブスクリプション状態の同期

## iOS デプロイ

### 1. App Store Connect の準備

1. **App Store Connect でアプリを作成**
   - Bundle ID: `com.fukugyou.roadmapai`
   - アプリ名: `副業ロードマップAI`

2. **アプリ情報の設定**
   - カテゴリ：ビジネス / 教育
   - 年齢制限：4+
   - プライバシーポリシーURL
   - 利用規約URL

### 2. ビルドとアップロード

```bash
# iOS用のビルド
eas build --platform ios --profile production

# TestFlightにアップロード（自動）
# または手動でApp Store Connectにアップロード
```

### 3. アプリ審査の準備

**審査用情報**
- テストアカウント（有料機能のテスト用）
- アプリの主要機能の説明
- AI機能の使用目的の説明
- データ収集・利用に関する説明

## Android デプロイ

### 1. Google Play Console の準備

1. **Google Play Console でアプリを作成**
   - パッケージ名: `com.fukugyou.roadmapai`
   - アプリ名: `副業ロードマップAI`

2. **Play Console の設定**
   - アプリ情報
   - ストア掲載情報
   - コンテンツ評価
   - プライバシーポリシー

### 2. ビルドとアップロード

```bash
# Android用のビルド
eas build --platform android --profile production

# Google Play Consoleに手動アップロード
# または自動デプロイの設定
```

## Web デプロイ（オプション）

### Firebase Hosting

```bash
# Webビルド
expo build:web

# Firebase Hostingにデプロイ
firebase deploy --only hosting
```

## CI/CD パイプライン

### GitHub Actions の設定

```yaml
name: Build and Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run lint
      - run: npm test

  build:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - name: Build iOS
        run: eas build --platform ios --profile production --non-interactive
      - name: Build Android
        run: eas build --platform android --profile production --non-interactive
```

## モニタリング

### Firebase Analytics
- ユーザー行動の分析
- 機能利用状況の監視
- コンバージョン率の測定

### Crashlytics
- クラッシュレポートの監視
- エラーの自動収集
- パフォーマンス監視

### RevenueCat Analytics
- サブスクリプション収益の分析
- チャーン率の監視
- LTV の測定

## セキュリティ

### APIキーの管理
- 環境変数での管理
- GitHub Secretsでの暗号化
- 定期的なローテーション

### ユーザーデータの保護
- HTTPS通信の強制
- データの暗号化
- GDPR/プライバシー法への準拠

## パフォーマンス最適化

### バンドルサイズの最適化
```bash
# バンドル分析
npx react-native-bundle-visualizer

# 不要なライブラリの削除
npm prune
```

### 画像の最適化
- 適切なフォーマット（WebP等）の使用
- 圧縮の実行
- CDNの活用

## トラブルシューティング

### よくある問題

1. **ビルドエラー**
   - 依存関係の確認
   - キャッシュのクリア
   - 環境変数の確認

2. **アプリ審査の却下**
   - ガイドラインの再確認
   - メタデータの修正
   - 機能説明の追加

3. **パフォーマンス問題**
   - プロファイリングの実行
   - メモリリークの確認
   - レンダリングの最適化

## 運用

### 定期的なタスク
- 依存関係のアップデート
- セキュリティパッチの適用
- パフォーマンス監視
- ユーザーフィードバックの確認

### サポート
- バグレポートの処理
- 機能リクエストの検討
- ユーザーサポートの提供