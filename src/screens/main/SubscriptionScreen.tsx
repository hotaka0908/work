import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Button, List, Chip } from 'react-native-paper';
import { useSubscription } from '@/services/SubscriptionContext';
import Icon from 'react-native-vector-icons/MaterialIcons';

const FEATURES = {
  free: [
    '1回のAI副業プラン診断',
    'ロードマップ閲覧（PDF形式）',
    '基本的な進捗管理',
    '月5回のAI相談'
  ],
  premium: [
    '無制限のAI副業プラン診断',
    'AIプランのカスタマイズ提案',
    '週次のやることリスト配信',
    '詳細なタスク進捗管理',
    '成長ログと可視化グラフ',
    '月30回のGPTチャット相談',
    '優先サポート',
    '新機能の先行アクセス'
  ]
};

const SubscriptionScreen = () => {
  const { isPremium, offerings, purchasePackage, restorePurchases, loading } = useSubscription();
  const [purchasing, setPurchasing] = useState(false);

  const handlePurchase = async () => {
    if (!offerings || offerings.length === 0) {
      Alert.alert('エラー', 'プランが読み込めませんでした。しばらくしてから再度お試しください。');
      return;
    }

    setPurchasing(true);
    try {
      const packageToPurchase = offerings[0].availablePackages.find(
        pkg => pkg.identifier === 'premium_monthly'
      );

      if (packageToPurchase) {
        await purchasePackage(packageToPurchase);
        Alert.alert('成功', 'プレミアムプランにアップグレードしました！');
      } else {
        Alert.alert('エラー', 'プランが見つかりませんでした。');
      }
    } catch (error: any) {
      if (error.message.includes('user cancelled')) {
        // User cancelled, do nothing
      } else {
        Alert.alert('購入エラー', 'プランの購入に失敗しました。再度お試しください。');
      }
    } finally {
      setPurchasing(false);
    }
  };

  const handleRestore = async () => {
    try {
      await restorePurchases();
      Alert.alert('復元完了', '購入履歴を復元しました。');
    } catch (error) {
      Alert.alert('復元エラー', '購入履歴の復元に失敗しました。');
    }
  };

  const renderFeatureList = (features: string[], isPremiumFeatures: boolean) => (
    <View style={styles.featureList}>
      {features.map((feature, index) => (
        <View key={index} style={styles.featureItem}>
          <Icon 
            name="check-circle" 
            size={20} 
            color={isPremiumFeatures ? "#6366f1" : "#10b981"} 
          />
          <Text style={[
            styles.featureText,
            isPremiumFeatures && styles.premiumFeatureText
          ]}>
            {feature}
          </Text>
        </View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>プラン管理</Text>
          <Text style={styles.subtitle}>
            あなたに最適なプランをお選びください
          </Text>
        </View>

        {/* Current Plan Status */}
        <Card style={[styles.statusCard, isPremium && styles.premiumStatusCard]}>
          <Card.Content>
            <View style={styles.statusHeader}>
              <Icon 
                name={isPremium ? "star" : "star-border"} 
                size={32} 
                color={isPremium ? "#f59e0b" : "#6b7280"} 
              />
              <View style={styles.statusInfo}>
                <Text style={styles.statusTitle}>
                  {isPremium ? 'プレミアム会員' : '無料プラン'}
                </Text>
                <Text style={styles.statusDescription}>
                  {isPremium ? 
                    '全機能をご利用いただけます' : 
                    '基本機能をご利用いただけます'
                  }
                </Text>
              </View>
              {isPremium && (
                <Chip 
                  icon="check"
                  style={styles.activeChip}
                  textStyle={styles.activeChipText}
                >
                  有効
                </Chip>
              )}
            </View>
          </Card.Content>
        </Card>

        {/* Free Plan */}
        <Card style={styles.planCard}>
          <Card.Content>
            <View style={styles.planHeader}>
              <Text style={styles.planTitle}>無料プラン</Text>
              <Text style={styles.planPrice}>
                ¥0<Text style={styles.planPeriod}>/月</Text>
              </Text>
            </View>
            <Text style={styles.planDescription}>
              副業を始めたい方向けの基本機能
            </Text>
            {renderFeatureList(FEATURES.free, false)}
          </Card.Content>
        </Card>

        {/* Premium Plan */}
        <Card style={[styles.planCard, styles.premiumCard]}>
          <View style={styles.premiumBadge}>
            <Text style={styles.premiumBadgeText}>おすすめ</Text>
          </View>
          <Card.Content>
            <View style={styles.planHeader}>
              <Text style={[styles.planTitle, styles.premiumPlanTitle]}>
                プレミアムプラン
              </Text>
              <Text style={[styles.planPrice, styles.premiumPlanPrice]}>
                ¥1,480<Text style={styles.planPeriod}>/月</Text>
              </Text>
            </View>
            <Text style={styles.planDescription}>
              本格的に副業で稼ぎたい方向けの全機能
            </Text>
            {renderFeatureList(FEATURES.premium, true)}
          </Card.Content>
          
          {!isPremium && (
            <Card.Actions style={styles.planActions}>
              <Button
                mode="contained"
                onPress={handlePurchase}
                loading={purchasing}
                disabled={purchasing || loading}
                style={styles.upgradeButton}
                contentStyle={styles.upgradeButtonContent}
                icon="star"
              >
                プレミアムにアップグレード
              </Button>
            </Card.Actions>
          )}
        </Card>

        {/* Benefits Section */}
        <Card style={styles.benefitsCard}>
          <Card.Content>
            <Text style={styles.benefitsTitle}>プレミアムの特典</Text>
            <View style={styles.benefits}>
              <View style={styles.benefitItem}>
                <Icon name="auto-awesome" size={24} color="#6366f1" />
                <View style={styles.benefitContent}>
                  <Text style={styles.benefitTitle}>AIカスタマイズ</Text>
                  <Text style={styles.benefitDescription}>
                    あなただけのオリジナルロードマップ
                  </Text>
                </View>
              </View>
              
              <View style={styles.benefitItem}>
                <Icon name="schedule" size={24} color="#10b981" />
                <View style={styles.benefitContent}>
                  <Text style={styles.benefitTitle}>週次タスク配信</Text>
                  <Text style={styles.benefitDescription}>
                    毎週最適化されたタスクリスト
                  </Text>
                </View>
              </View>
              
              <View style={styles.benefitItem}>
                <Icon name="chat" size={24} color="#ec4899" />
                <View style={styles.benefitContent}>
                  <Text style={styles.benefitTitle}>無制限AI相談</Text>
                  <Text style={styles.benefitDescription}>
                    24時間いつでもAIコーチに相談
                  </Text>
                </View>
              </View>
              
              <View style={styles.benefitItem}>
                <Icon name="trending-up" size={24} color="#f59e0b" />
                <View style={styles.benefitContent}>
                  <Text style={styles.benefitTitle}>詳細分析</Text>
                  <Text style={styles.benefitDescription}>
                    成長を可視化する詳細レポート
                  </Text>
                </View>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* FAQ */}
        <Card style={styles.faqCard}>
          <Card.Content>
            <Text style={styles.faqTitle}>よくある質問</Text>
            
            <List.AccordionGroup>
              <List.Accordion
                title="いつでも解約できますか？"
                id="1"
                left={() => <List.Icon icon="help-circle" />}
              >
                <List.Item description="はい、いつでも設定画面から解約可能です。解約後も期間終了まで全機能をご利用いただけます。" />
              </List.Accordion>
              
              <List.Accordion
                title="他のデバイスでも利用できますか？"
                id="2"
                left={() => <List.Icon icon="help-circle" />}
              >
                <List.Item description="同じApple IDまたはGoogle アカウントでサインインすれば、複数のデバイスで利用可能です。" />
              </List.Accordion>
              
              <List.Accordion
                title="購入履歴を復元するには？"
                id="3"
                left={() => <List.Icon icon="help-circle" />}
              >
                <List.Item description="下の「購入履歴を復元」ボタンを押すことで、過去の購入を復元できます。" />
              </List.Accordion>
            </List.AccordionGroup>
          </Card.Content>
        </Card>

        {/* Restore Button */}
        <View style={styles.restoreContainer}>
          <Button
            mode="text"
            onPress={handleRestore}
            disabled={loading}
            textColor="#6b7280"
          >
            購入履歴を復元
          </Button>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  statusCard: {
    marginHorizontal: 24,
    marginBottom: 24,
    backgroundColor: '#ffffff',
  },
  premiumStatusCard: {
    borderColor: '#f59e0b',
    borderWidth: 2,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusInfo: {
    flex: 1,
    marginLeft: 16,
  },
  statusTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  statusDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  activeChip: {
    backgroundColor: '#dcfce7',
  },
  activeChipText: {
    color: '#16a34a',
  },
  planCard: {
    marginHorizontal: 24,
    marginBottom: 16,
    backgroundColor: '#ffffff',
    position: 'relative',
  },
  premiumCard: {
    borderColor: '#6366f1',
    borderWidth: 2,
  },
  premiumBadge: {
    position: 'absolute',
    top: -8,
    right: 16,
    backgroundColor: '#6366f1',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 1,
  },
  premiumBadgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  planTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  premiumPlanTitle: {
    color: '#6366f1',
  },
  planPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  premiumPlanPrice: {
    color: '#6366f1',
  },
  planPeriod: {
    fontSize: 16,
    fontWeight: 'normal',
    color: '#6b7280',
  },
  planDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 16,
  },
  featureList: {
    gap: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
    flex: 1,
  },
  premiumFeatureText: {
    color: '#1f2937',
  },
  planActions: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  upgradeButton: {
    backgroundColor: '#6366f1',
    flex: 1,
  },
  upgradeButtonContent: {
    paddingVertical: 8,
  },
  benefitsCard: {
    marginHorizontal: 24,
    marginBottom: 24,
    backgroundColor: '#ffffff',
  },
  benefitsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  benefits: {
    gap: 16,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  benefitContent: {
    flex: 1,
    marginLeft: 16,
  },
  benefitTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
  },
  benefitDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  faqCard: {
    marginHorizontal: 24,
    marginBottom: 24,
    backgroundColor: '#ffffff',
  },
  faqTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  restoreContainer: {
    alignItems: 'center',
    paddingBottom: 40,
  },
});

export default SubscriptionScreen;