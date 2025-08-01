import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { List, Card, Switch, Button, Avatar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAuth } from '@/services/AuthContext';
import { useSubscription } from '@/services/SubscriptionContext';
import { RootStackParamList } from '@/types';
import Icon from 'react-native-vector-icons/MaterialIcons';

type SettingsScreenNavigationProp = StackNavigationProp<RootStackParamList>;

const SettingsScreen = () => {
  const navigation = useNavigation<SettingsScreenNavigationProp>();
  const { currentUser, logout } = useAuth();
  const { isPremium, customerInfo } = useSubscription();
  
  const [notifications, setNotifications] = useState(true);
  const [weeklyReminders, setWeeklyReminders] = useState(true);
  const [taskReminders, setTaskReminders] = useState(true);
  const [motivationMessages, setMotivationMessages] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      'ログアウト',
      'ログアウトしますか？',
      [
        { text: 'キャンセル', style: 'cancel' },
        { 
          text: 'ログアウト', 
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
            } catch (error) {
              Alert.alert('エラー', 'ログアウトに失敗しました');
            }
          }
        }
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'アカウント削除',
      'アカウントを削除すると、すべてのデータが失われます。この操作は取り消せません。',
      [
        { text: 'キャンセル', style: 'cancel' },
        { 
          text: '削除', 
          style: 'destructive',
          onPress: () => {
            // TODO: Implement account deletion
            Alert.alert('確認', 'アカウント削除機能は準備中です。');
          }
        }
      ]
    );
  };

  const getSubscriptionStatus = () => {
    if (isPremium) {
      return {
        title: 'プレミアム会員',
        subtitle: '月額1,480円',
        color: '#f59e0b',
        icon: 'star'
      };
    } else {
      return {
        title: '無料プラン',
        subtitle: 'プレミアムにアップグレード',
        color: '#6b7280',
        icon: 'star-border'
      };
    }
  };

  const subscriptionStatus = getSubscriptionStatus();

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>設定</Text>
        </View>

        {/* Profile Section */}
        <Card style={styles.profileCard}>
          <Card.Content style={styles.profileContent}>
            <Avatar.Text 
              size={64} 
              label={currentUser?.name?.charAt(0) || 'U'}
              style={styles.avatar}
            />
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{currentUser?.name}</Text>
              <Text style={styles.profileEmail}>{currentUser?.email}</Text>
            </View>
          </Card.Content>
        </Card>

        {/* Subscription Section */}
        <Card style={styles.sectionCard}>
          <List.Item
            title={subscriptionStatus.title}
            description={subscriptionStatus.subtitle}
            left={() => (
              <Icon 
                name={subscriptionStatus.icon} 
                size={24} 
                color={subscriptionStatus.color}
                style={styles.listIcon}
              />
            )}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => navigation.navigate('Subscription')}
            style={styles.listItem}
          />
        </Card>

        {/* Notifications Section */}
        <Card style={styles.sectionCard}>
          <List.Subheader>通知設定</List.Subheader>
          
          <List.Item
            title="プッシュ通知"
            description="アプリからの通知を受け取る"
            left={() => (
              <Icon 
                name="notifications" 
                size={24} 
                color="#6366f1"
                style={styles.listIcon}
              />
            )}
            right={() => (
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                color="#6366f1"
              />
            )}
            style={styles.listItem}
          />

          <List.Item
            title="週次リマインダー"
            description="週の始めにタスクをお知らせ"
            left={() => (
              <Icon 
                name="event" 
                size={24} 
                color="#10b981"
                style={styles.listIcon}
              />
            )}
            right={() => (
              <Switch
                value={weeklyReminders}
                onValueChange={setWeeklyReminders}
                color="#6366f1"
                disabled={!notifications}
              />
            )}
            style={styles.listItem}
          />

          <List.Item
            title="タスクリマインダー"
            description="期限が近いタスクをお知らせ"
            left={() => (
              <Icon 
                name="assignment-late" 
                size={24} 
                color="#f59e0b"
                style={styles.listIcon}
              />
            )}
            right={() => (
              <Switch
                value={taskReminders}
                onValueChange={setTaskReminders}
                color="#6366f1"
                disabled={!notifications}
              />
            )}
            style={styles.listItem}
          />

          <List.Item
            title="モチベーションメッセージ"
            description="励ましのメッセージを受け取る"
            left={() => (
              <Icon 
                name="favorite" 
                size={24} 
                color="#ec4899"
                style={styles.listIcon}
              />
            )}
            right={() => (
              <Switch
                value={motivationMessages}
                onValueChange={setMotivationMessages}
                color="#6366f1"
                disabled={!notifications}
              />
            )}
            style={styles.listItem}
          />
        </Card>

        {/* App Section */}
        <Card style={styles.sectionCard}>
          <List.Subheader>アプリ情報</List.Subheader>
          
          <List.Item
            title="利用規約"
            left={() => (
              <Icon 
                name="description" 
                size={24} 
                color="#6b7280"
                style={styles.listIcon}
              />
            )}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => {
              // TODO: Navigate to terms of service
              Alert.alert('準備中', '利用規約画面は準備中です。');
            }}
            style={styles.listItem}
          />

          <List.Item
            title="プライバシーポリシー"
            left={() => (
              <Icon 
                name="privacy-tip" 
                size={24} 
                color="#6b7280"
                style={styles.listIcon}
              />
            )}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => {
              // TODO: Navigate to privacy policy
              Alert.alert('準備中', 'プライバシーポリシー画面は準備中です。');
            }}
            style={styles.listItem}
          />

          <List.Item
            title="お問い合わせ"
            left={() => (
              <Icon 
                name="support" 
                size={24} 
                color="#6b7280"
                style={styles.listIcon}
              />
            )}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => {
              // TODO: Navigate to support/contact
              Alert.alert('準備中', 'お問い合わせ画面は準備中です。');
            }}
            style={styles.listItem}
          />

          <List.Item
            title="アプリバージョン"
            description="1.0.0"
            left={() => (
              <Icon 
                name="info" 
                size={24} 
                color="#6b7280"
                style={styles.listIcon}
              />
            )}
            style={styles.listItem}
          />
        </Card>

        {/* Account Actions */}
        <Card style={styles.sectionCard}>
          <List.Subheader>アカウント</List.Subheader>
          
          <List.Item
            title="プロフィール編集"
            left={() => (
              <Icon 
                name="edit" 
                size={24} 
                color="#6366f1"
                style={styles.listIcon}
              />
            )}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => {
              // TODO: Navigate to profile edit
              Alert.alert('準備中', 'プロフィール編集画面は準備中です。');
            }}
            style={styles.listItem}
          />

          <List.Item
            title="データエクスポート"
            description="あなたのデータをダウンロード"
            left={() => (
              <Icon 
                name="download" 
                size={24} 
                color="#10b981"
                style={styles.listIcon}
              />
            )}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => {
              // TODO: Implement data export
              Alert.alert('準備中', 'データエクスポート機能は準備中です。');
            }}
            style={styles.listItem}
          />
        </Card>

        {/* Danger Zone */}
        <Card style={[styles.sectionCard, styles.dangerCard]}>
          <List.Subheader style={styles.dangerHeader}>危険な操作</List.Subheader>
          
          <Button
            mode="outlined"
            onPress={handleLogout}
            style={styles.logoutButton}
            textColor="#ef4444"
            icon="logout"
          >
            ログアウト
          </Button>

          <Button
            mode="outlined"
            onPress={handleDeleteAccount}
            style={styles.deleteButton}
            textColor="#ef4444"
            icon="delete-forever"
          >
            アカウント削除
          </Button>
        </Card>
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
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  profileCard: {
    marginHorizontal: 24,
    marginBottom: 24,
    backgroundColor: '#ffffff',
  },
  profileContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  avatar: {
    backgroundColor: '#6366f1',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#6b7280',
  },
  sectionCard: {
    marginHorizontal: 24,
    marginBottom: 16,
    backgroundColor: '#ffffff',
  },
  listItem: {
    paddingVertical: 4,
  },
  listIcon: {
    marginLeft: 16,
    marginRight: 16,
    alignSelf: 'center',
  },
  dangerCard: {
    borderColor: '#fecaca',
    borderWidth: 1,
  },
  dangerHeader: {
    color: '#ef4444',
  },
  logoutButton: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderColor: '#ef4444',
  },
  deleteButton: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderColor: '#ef4444',
  },
});

export default SettingsScreen;