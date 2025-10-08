# セットアップガイド

## 🚨 重要: APIキーのセキュリティ対応

### 1. OpenAI APIキーの再発行

漏洩したAPIキーを無効化し、新しいキーを発行してください。

#### 手順:
1. [OpenAI Platform](https://platform.openai.com/api-keys) にアクセス
2. ログイン後、左メニューから「API keys」を選択
3. 漏洩したキー（`sk-proj-qQ6jGMDt...`）を探して「Revoke」（無効化）
4. 「Create new secret key」をクリック
5. キーの名前を入力（例: `fukugyou-roadmap-ai-production`）
6. 生成されたキーをコピー（二度と表示されません！）
7. `.env`ファイルの`OPENAI_API_KEY`に貼り付け

### 2. Firebase設定

1. [Firebase Console](https://console.firebase.google.com/) にアクセス
2. プロジェクトを作成（または既存プロジェクトを選択）
3. プロジェクト設定 > 全般 > マイアプリ で「ウェブアプリを追加」
4. 表示される設定情報を`.env`ファイルに設定:

```bash
FIREBASE_API_KEY=your_actual_api_key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
```

5. Authentication を有効化:
   - Firebase Console > Authentication > 始める
   - ログイン方法 > メール/パスワード を有効化

6. Firestore を有効化:
   - Firebase Console > Firestore Database > データベースの作成
   - テストモードで開始（後で本番モードに変更）

### 3. RevenueCat設定（課金機能を使う場合）

1. [RevenueCat](https://www.revenuecat.com/) でアカウント作成
2. 新しいプロジェクトを作成
3. iOS/Android アプリを追加
4. API Keys をコピーして`.env`に設定:

```bash
REVENUECAT_API_KEY_IOS=your_ios_key
REVENUECAT_API_KEY_ANDROID=your_android_key
```

### 4. 環境変数の確認

`.env`ファイルが正しく設定されているか確認:

```bash
cat .env
```

全ての`your_*`が実際の値に置き換わっていることを確認してください。

## 📦 依存関係の更新

このプロジェクトは古いパッケージを使用しているため、更新をお勧めします。

### 注意事項
- 一度に全てを更新するとエラーが発生する可能性があります
- まずはマイナーアップデートから始めることをお勧めします

### 更新コマンド

```bash
# パッケージ情報を確認
npm outdated

# 安全な更新（マイナーバージョンのみ）
npm update

# メジャーアップデート（破壊的変更の可能性あり）
npm install expo@latest
npm install react@latest react-native@latest
npm install firebase@latest
npm install openai@latest
```

## 🧪 動作確認

1. 依存関係のインストール:
```bash
npm install
```

2. アプリの起動:
```bash
npm start
```

3. エラーがないか確認:
   - Firebase接続エラー
   - OpenAI API呼び出しエラー
   - RevenueCat初期化エラー

## 🔒 セキュリティチェックリスト

- [ ] OpenAI APIキーを無効化して再発行
- [ ] `.env`ファイルがgitにコミットされていないことを確認
- [ ] Firebase、RevenueCatの実際の設定値を`.env`に記入
- [ ] `.gitignore`に`.env`が含まれていることを確認
- [ ] 本番環境では Firebase のセキュリティルールを設定

## 📝 次にやること

1. Firestoreのセキュリティルールを設定
2. 実際のデバイスでテスト
3. エラーハンドリングの追加テスト
4. UI/UXの改善
5. App StoreとGoogle Playへの申請準備
