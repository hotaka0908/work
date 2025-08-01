import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Button, ProgressBar, FAB } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAuth } from '@/services/AuthContext';
import { useSubscription } from '@/services/SubscriptionContext';
import { OpenAIService } from '@/services/openai';
import { RootStackParamList, Roadmap, Task } from '@/types';
import Icon from 'react-native-vector-icons/MaterialIcons';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { currentUser } = useAuth();
  const { isPremium } = useSubscription();
  
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [todayTasks, setTodayTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  const generateRoadmap = async () => {
    if (!currentUser) return;

    setLoading(true);
    try {
      // Create user profile from user data
      const userProfile = {
        occupation: (currentUser as any).occupation || '',
        desiredSideJob: (currentUser as any).desiredSideJob || [],
        skills: (currentUser as any).skills || [],
        experience: (currentUser as any).experience || 'beginner',
        availableTime: (currentUser as any).availableTime || 5,
        goals: (currentUser as any).goals || '',
        currentIncome: (currentUser as any).currentIncome || 0,
        targetIncome: (currentUser as any).targetIncome || 50000,
      };

      const generatedRoadmap = await OpenAIService.generateRoadmap(userProfile);
      generatedRoadmap.userId = currentUser.id;
      
      setRoadmap(generatedRoadmap);
      // TODO: Save to Firestore
    } catch (error: any) {
      Alert.alert('エラー', error.message);
    } finally {
      setLoading(false);
    }
  };

  const completedSteps = roadmap?.steps.filter(step => step.completed).length || 0;
  const totalSteps = roadmap?.steps.length || 0;
  const progress = totalSteps > 0 ? completedSteps / totalSteps : 0;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>こんにちは、{currentUser?.name}さん！</Text>
          <Text style={styles.subtitle}>
            {isPremium ? 'プレミアム会員' : '無料プラン'}
          </Text>
        </View>

        {/* Roadmap Section */}
        {roadmap ? (
          <Card style={styles.card}>
            <Card.Content>
              <View style={styles.cardHeader}>
                <Icon name="map" size={24} color="#6366f1" />
                <Text style={styles.cardTitle}>現在のロードマップ</Text>
              </View>
              <Text style={styles.roadmapTitle}>{roadmap.title}</Text>
              <Text style={styles.roadmapDescription} numberOfLines={2}>
                {roadmap.description}
              </Text>
              <View style={styles.progressSection}>
                <Text style={styles.progressText}>
                  進捗: {completedSteps}/{totalSteps} ステップ完了
                </Text>
                <ProgressBar 
                  progress={progress} 
                  color="#6366f1" 
                  style={styles.progressBar} 
                />
              </View>
            </Card.Content>
            <Card.Actions>
              <Button 
                mode="contained" 
                onPress={() => navigation.navigate('Roadmap', { roadmapId: roadmap.id })}
                style={styles.cardButton}
              >
                詳細を見る
              </Button>
            </Card.Actions>
          </Card>
        ) : (
          <Card style={styles.card}>
            <Card.Content>
              <View style={styles.cardHeader}>
                <Icon name="auto-awesome" size={24} color="#6366f1" />
                <Text style={styles.cardTitle}>AI副業診断</Text>
              </View>
              <Text style={styles.cardDescription}>
                あなたのプロフィールを基に、最適な副業ロードマップを作成します
              </Text>
            </Card.Content>
            <Card.Actions>
              <Button 
                mode="contained" 
                onPress={generateRoadmap}
                loading={loading}
                disabled={loading}
                style={styles.cardButton}
              >
                ロードマップを作成
              </Button>
            </Card.Actions>
          </Card>
        )}

        {/* Today's Tasks */}
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <Icon name="today" size={24} color="#10b981" />
              <Text style={styles.cardTitle}>今日のタスク</Text>
            </View>
            {todayTasks.length > 0 ? (
              <View>
                {todayTasks.slice(0, 3).map((task) => (
                  <View key={task.id} style={styles.taskItem}>
                    <Icon 
                      name={task.completed ? "check-circle" : "radio-button-unchecked"} 
                      size={20} 
                      color={task.completed ? "#10b981" : "#9ca3af"} 
                    />
                    <Text 
                      style={[
                        styles.taskText, 
                        task.completed && styles.taskCompleted
                      ]}
                    >
                      {task.title}
                    </Text>
                  </View>
                ))}
                {todayTasks.length > 3 && (
                  <Text style={styles.moreTasksText}>
                    他 {todayTasks.length - 3} 件のタスク
                  </Text>
                )}
              </View>
            ) : (
              <Text style={styles.emptyText}>今日のタスクはありません</Text>
            )}
          </Card.Content>
          <Card.Actions>
            <Button 
              mode="outlined" 
              onPress={() => navigation.navigate('Tasks')}
            >
              すべてのタスクを見る
            </Button>
          </Card.Actions>
        </Card>

        {/* Quick Actions */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>クイックアクション</Text>
            <View style={styles.quickActions}>
              <Button
                mode="outlined"
                icon="chat"
                onPress={() => navigation.navigate('Chat')}
                style={styles.quickActionButton}
              >
                AI相談
              </Button>
              <Button
                mode="outlined"
                icon="trending-up"
                onPress={() => navigation.navigate('Progress')}
                style={styles.quickActionButton}
              >
                進捗確認
              </Button>
            </View>
          </Card.Content>
        </Card>

        {/* Premium Upgrade */}
        {!isPremium && (
          <Card style={[styles.card, styles.premiumCard]}>
            <Card.Content>
              <View style={styles.cardHeader}>
                <Icon name="star" size={24} color="#f59e0b" />
                <Text style={styles.cardTitle}>プレミアムにアップグレード</Text>
              </View>
              <Text style={styles.cardDescription}>
                カスタマイズ提案、週次タスク配信、無制限AI相談など、さらなる機能をご利用いただけます
              </Text>
            </Card.Content>
            <Card.Actions>
              <Button 
                mode="contained" 
                onPress={() => navigation.navigate('Subscription')}
                style={[styles.cardButton, styles.premiumButton]}
              >
                詳細を見る
              </Button>
            </Card.Actions>
          </Card>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <FAB
        icon="chat"
        style={styles.fab}
        onPress={() => navigation.navigate('Chat')}
      />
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
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  card: {
    marginHorizontal: 24,
    marginBottom: 16,
    backgroundColor: '#ffffff',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginLeft: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  roadmapTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 8,
  },
  roadmapDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 16,
  },
  progressSection: {
    marginBottom: 8,
  },
  progressText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  taskText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
    flex: 1,
  },
  taskCompleted: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },
  moreTasksText: {
    fontSize: 12,
    color: '#6b7280',
    fontStyle: 'italic',
    marginTop: 4,
  },
  emptyText: {
    fontSize: 14,
    color: '#9ca3af',
    fontStyle: 'italic',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  quickActionButton: {
    flex: 1,
  },
  cardButton: {
    backgroundColor: '#6366f1',
  },
  premiumCard: {
    borderColor: '#f59e0b',
    borderWidth: 1,
  },
  premiumButton: {
    backgroundColor: '#f59e0b',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6366f1',
  },
});

export default HomeScreen;