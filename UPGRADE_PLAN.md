# 依存関係アップグレード計画

## 現状

現在のプロジェクトは以下の脆弱性を含んでいます:

- **16個の脆弱性** (低: 2, 中: 10, 高: 4)
- 主な原因: Expo 50 / Firebase 10 / React Native 0.73 が古い

## アップグレード戦略

### オプション1: 段階的アップグレード（推奨）

プロダクション環境で安全に運用するための段階的なアップグレードプラン。

#### フェーズ1: 軽微な更新（即座に実施可能）
```bash
# 開発依存関係の更新
npm install --save-dev typescript@latest
npm install --save-dev @typescript-eslint/eslint-plugin@latest @typescript-eslint/parser@latest
npm install --save-dev eslint@latest
```

#### フェーズ2: Firebase更新（テスト必須）
```bash
# Firebase SDK を v10 -> v11にアップデート
npm install firebase@latest
```

**注意**: Firebase v11では一部APIが変更されている可能性があります。

#### フェーズ3: Expo更新（メジャーアップデート）
```bash
# Expo SDK 50 -> 51にアップデート
npx expo install expo@~51.0.0
npx expo install --fix
```

**注意**:
- React Native、react-navigation、その他の依存関係も自動更新されます
- 破壊的変更がある可能性があります

#### フェーズ4: メジャーバージョンアップ（慎重に）
```bash
# Expo SDK 51 -> 52 -> 53 -> 54
npx expo install expo@latest
npx expo install --fix
```

### オプション2: 一括強制アップグレード（非推奨）

```bash
# 全ての依存関係を最新に強制更新
npm audit fix --force
```

⚠️ **警告**: このコマンドは多くの破壊的変更を含みます。本番環境では推奨しません。

## 現在の脆弱性の詳細

### 1. semver (高: Regular Expression DoS)
- **影響**: @expo/image-utils経由
- **修正**: Expo 54へのアップグレードが必要

### 2. send (テンプレートインジェクション/XSS)
- **影響**: @expo/cli経由
- **修正**: Expo 54へのアップグレードが必要

### 3. undici (中: 不十分なランダム値使用)
- **影響**: Firebase SDK経由
- **修正**: Firebase 12へのアップグレードが必要

## 推奨アクション

### 即座に実施すべきこと

1. ✅ **expo-constants を追加** (既に完了)
```bash
npm install expo-constants
```

2. ✅ **環境変数の設定を確認** (既に完了)
   - `.env`ファイルの設定
   - `app.json`の`extra`セクション

3. **TypeScriptとリンターの更新**
```bash
npm install --save-dev typescript@latest @typescript-eslint/eslint-plugin@latest @typescript-eslint/parser@latest
```

### 中期的に実施すべきこと（1-2週間以内）

1. **テスト環境でFirebase v11にアップグレード**
```bash
npm install firebase@^11.0.0
```

2. **動作確認**
   - 認証機能のテスト
   - Firestoreの読み書きテスト
   - エラーハンドリングの確認

3. **問題なければ本番環境に反映**

### 長期的に実施すべきこと（1-3ヶ月以内）

1. **Expo SDK 51へアップグレード**
2. **React Navigation v7へアップグレード**
3. **全ての依存関係を最新版に更新**

## 脆弱性の緊急度評価

### 🔴 高 (4件)
- **semver**: DoS攻撃のリスクあり
- **send**: XSS攻撃のリスクあり

### 🟡 中 (10件)
- **undici**: ランダム値生成とDoSのリスク
- Firebase関連の脆弱性

### 🟢 低 (2件)
- 影響は限定的

## リスク評価

### 現状維持のリスク
- セキュリティ脆弱性の放置
- 将来的なアップグレードがより困難に
- 新機能やバグフィックスの恩恵を受けられない

### アップグレードのリスク
- 破壊的変更による動作不良
- 一時的な開発停止
- テストとデバッグの時間が必要

## 結論

**推奨**: オプション1の段階的アップグレードを採用

1. まず開発依存関係を更新（リスク低）
2. Firebaseをv11に更新してテスト（リスク中）
3. 問題なければExpo SDK 51へ更新（リスク高）
4. 最終的にExpo SDK最新版へ更新

各フェーズで十分なテストを実施し、問題があれば前のバージョンにロールバックできるようにしておくことが重要です。
