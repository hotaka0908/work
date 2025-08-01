# セキュリティガイド

## 🔐 APIキーとシークレットの管理

### 重要な注意事項
- **絶対にAPIキーをコードに直接記述しないでください**
- **GitHubなどの公開リポジトリにAPIキーをプッシュしないでください**
- **`.env`ファイルは`.gitignore`に含まれており、Gitで追跡されません**

### 環境変数の設定

1. **ローカル開発環境**
   - `.env`ファイルにAPIキーを設定済み
   - このファイルはGitで追跡されません（.gitignoreに含まれています）

2. **本番環境での設定**
   ```bash
   # Expo/EAS での環境変数設定
   eas secret:create --scope project --name OPENAI_API_KEY --value "your-api-key"
   eas secret:create --scope project --name FIREBASE_API_KEY --value "your-firebase-key"
   ```

3. **CI/CDでの設定**
   - GitHub ActionsのSecretsに保存
   - 暗号化された形で管理
   - ビルド時のみアクセス可能

## 🛡️ セキュリティ対策

### Firebase セキュリティルール
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // ユーザーは自分のデータのみアクセス可能
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // ロードマップは所有者のみアクセス可能
    match /roadmaps/{roadmapId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // タスクは所有者のみアクセス可能
    match /tasks/{taskId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // チャットセッションは所有者のみアクセス可能
    match /chatSessions/{sessionId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
  }
}
```

### 入力値のサニタイゼーション
- すべてのユーザー入力を適切にサニタイズ
- XSS攻撃の防止
- SQLインジェクション対策（NoSQLでも重要）

### データ暗号化
- 通信はHTTPS強制
- 機密データの暗号化
- パスワードのハッシュ化（Firebase Authが自動処理）

## 🔒 APIキー漏洩時の対応

### 漏洩が発覚した場合の手順

1. **即座にAPIキーを無効化**
   - OpenAI Platform でAPIキーを削除
   - Firebase でプロジェクトキーをローテーション
   - RevenueCat でキーを再生成

2. **新しいAPIキーの生成と設定**
   ```bash
   # 新しいキーを環境変数に設定
   eas secret:delete --scope project --name OPENAI_API_KEY
   eas secret:create --scope project --name OPENAI_API_KEY --value "new-api-key"
   ```

3. **影響範囲の調査**
   - ログの確認
   - 不正アクセスの有無
   - データ漏洩の確認

4. **セキュリティ強化**
   - API使用量の制限設定
   - IP制限の設定（可能な場合）
   - モニタリング強化

## 📊 セキュリティ監視

### Firebase Security Rules のテスト
```javascript
// Firestoreルールのテスト
firebase emulators:start --only firestore
npm run test:security
```

### APIアクセスの監視
- OpenAI APIの使用量監視
- 異常なトラフィックの検出
- コスト監視とアラート設定

### ログ監視
```javascript
// セキュリティイベントのログ
console.warn('Security Event:', {
  event: 'unauthorized_access_attempt',
  userId: userId,
  timestamp: new Date().toISOString(),
  ip: requestIP
});
```

## 🔧 開発時のベストプラクティス

### 1. 環境分離
- 開発・ステージング・本番環境の完全分離
- 各環境で異なるAPIキーを使用
- 環境間でのデータ混在防止

### 2. 最小権限の原則
- 必要最小限の権限のみ付与
- 定期的な権限の見直し
- 不要なアクセス権の削除

### 3. 定期的なセキュリティ監査
```bash
# 依存関係の脆弱性チェック
npm audit

# セキュリティアップデートの適用
npm audit fix
```

### 4. セキュアなコーディング
```typescript
// 入力値の検証
const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>]/g, '');
};

// エラーハンドリング（機密情報を漏らさない）
try {
  // API呼び出し
} catch (error) {
  // 詳細なエラー情報は開発環境のみ
  if (__DEV__) {
    console.error(error);
  }
  throw new Error('処理中にエラーが発生しました');
}
```

## 🚨 インシデント対応

### 緊急連絡先
- 開発チーム責任者
- セキュリティ担当者
- インフラ担当者

### 対応手順書
1. インシデントの検知・報告
2. 影響範囲の特定
3. 緊急対応の実施
4. 原因調査と対策
5. 再発防止策の実装
6. 報告書の作成

## 🔍 コンプライアンス

### プライバシー保護
- GDPR準拠
- 個人情報保護法準拠
- データ削除要求への対応

### データ保持ポリシー
- 不要なデータの定期削除
- バックアップの暗号化
- データ転送時の暗号化

---

**重要**: このドキュメントは定期的に更新し、最新のセキュリティ脅威に対応してください。