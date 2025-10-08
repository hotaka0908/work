import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Card, SegmentedButtons } from 'react-native-paper';
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';
import { ProgressData } from '@/types';
import Icon from 'react-native-vector-icons/MaterialIcons';

const screenWidth = Dimensions.get('window').width;

const ProgressScreen = () => {
  const [timeRange, setTimeRange] = useState('week');
  const [progressData, setProgressData] = useState<ProgressData[]>([]);

  useEffect(() => {
    // TODO: Fetch progress data from Firestore
    generateMockData();
  }, [timeRange]);

  const generateMockData = () => {
    const today = new Date();
    const data: ProgressData[] = [];
    
    const days = timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 90;
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      data.push({
        date,
        tasksCompleted: Math.floor(Math.random() * 5) + 1,
        totalTasks: 5,
        completionRate: Math.random() * 0.4 + 0.6, // 60-100%
        motivationLevel: Math.floor(Math.random() * 2) + 4, // 4-5
        notes: i % 7 === 0 ? '今週の振り返りを記録' : undefined
      });
    }
    
    setProgressData(data);
  };

  const getStats = () => {
    if (progressData.length === 0) return null;
    
    const totalTasks = progressData.reduce((sum, day) => sum + day.totalTasks, 0);
    const completedTasks = progressData.reduce((sum, day) => sum + day.tasksCompleted, 0);
    const avgCompletionRate = progressData.reduce((sum, day) => sum + day.completionRate, 0) / progressData.length;
    const avgMotivation = progressData.reduce((sum, day) => sum + day.motivationLevel, 0) / progressData.length;
    const streak = calculateStreak();
    
    return {
      totalTasks,
      completedTasks,
      avgCompletionRate,
      avgMotivation,
      streak
    };
  };

  const calculateStreak = () => {
    let streak = 0;
    for (let i = progressData.length - 1; i >= 0; i--) {
      if (progressData[i].completionRate >= 0.8) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  const getCompletionChartData = () => {
    const labels = progressData.map(day => {
      if (timeRange === 'week') {
        return day.date.toLocaleDateString('ja-JP', { weekday: 'short' });
      } else {
        return day.date.getDate().toString();
      }
    });
    
    const data = progressData.map(day => Math.round(day.completionRate * 100));
    
    return {
      labels: labels.slice(-7), // Show last 7 points to avoid overcrowding
      datasets: [{
        data: data.slice(-7),
        color: (opacity = 1) => `rgba(99, 102, 241, ${opacity})`,
        strokeWidth: 2
      }]
    };
  };

  const getTasksChartData = () => {
    const labels = progressData.map(day => {
      if (timeRange === 'week') {
        return day.date.toLocaleDateString('ja-JP', { weekday: 'short' });
      } else {
        return day.date.getDate().toString();
      }
    });
    
    return {
      labels: labels.slice(-7),
      datasets: [
        {
          data: progressData.slice(-7).map(day => day.tasksCompleted),
          color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
        }
      ]
    };
  };

  const getMotivationDistribution = () => {
    const distribution = [0, 0, 0, 0, 0]; // levels 1-5
    progressData.forEach(day => {
      distribution[day.motivationLevel - 1]++;
    });
    
    return [
      {
        name: '最高',
        population: distribution[4],
        color: '#10b981',
        legendFontColor: '#1f2937',
        legendFontSize: 12,
      },
      {
        name: '高い',
        population: distribution[3],
        color: '#6366f1',
        legendFontColor: '#1f2937',
        legendFontSize: 12,
      },
      {
        name: '普通',
        population: distribution[2],
        color: '#f59e0b',
        legendFontColor: '#1f2937',
        legendFontSize: 12,
      },
      {
        name: '低い',
        population: distribution[1],
        color: '#ef4444',
        legendFontColor: '#1f2937',
        legendFontSize: 12,
      },
      {
        name: '最低',
        population: distribution[0],
        color: '#9ca3af',
        legendFontColor: '#1f2937',
        legendFontSize: 12,
      },
    ].filter(item => item.population > 0);
  };

  const stats = getStats();
  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    color: (opacity = 1) => `rgba(99, 102, 241, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(31, 41, 55, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false
  };

  if (!stats) {
    return (
      <View style={styles.container}>
        <Text>データを読み込み中...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>進捗レポート</Text>
          
          {/* Time Range Selector */}
          <SegmentedButtons
            value={timeRange}
            onValueChange={setTimeRange}
            buttons={[
              { value: 'week', label: '1週間' },
              { value: 'month', label: '1ヶ月' },
              { value: 'quarter', label: '3ヶ月' },
            ]}
            style={styles.segmentedButtons}
          />
        </View>

        {/* Overview Stats */}
        <View style={styles.statsGrid}>
          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Icon name="assignment-turned-in" size={24} color="#10b981" />
              <Text style={styles.statNumber}>{stats.completedTasks}</Text>
              <Text style={styles.statLabel}>完了タスク</Text>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Icon name="trending-up" size={24} color="#6366f1" />
              <Text style={styles.statNumber}>{Math.round(stats.avgCompletionRate * 100)}%</Text>
              <Text style={styles.statLabel}>平均達成率</Text>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Icon name="local-fire-department" size={24} color="#f59e0b" />
              <Text style={styles.statNumber}>{stats.streak}</Text>
              <Text style={styles.statLabel}>連続達成日</Text>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Icon name="sentiment-very-satisfied" size={24} color="#ec4899" />
              <Text style={styles.statNumber}>{stats.avgMotivation.toFixed(1)}</Text>
              <Text style={styles.statLabel}>平均モチベ</Text>
            </Card.Content>
          </Card>
        </View>

        {/* Completion Rate Chart */}
        <Card style={styles.chartCard}>
          <Card.Content>
            <View style={styles.chartHeader}>
              <Icon name="show-chart" size={24} color="#6366f1" />
              <Text style={styles.chartTitle}>タスク達成率の推移</Text>
            </View>
            <LineChart
              data={getCompletionChartData()}
              width={screenWidth - 80}
              height={200}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
              fromZero
              segments={4}
            />
          </Card.Content>
        </Card>

        {/* Tasks Completed Chart */}
        <Card style={styles.chartCard}>
          <Card.Content>
            <View style={styles.chartHeader}>
              <Icon name="bar-chart" size={24} color="#10b981" />
              <Text style={styles.chartTitle}>日別完了タスク数</Text>
            </View>
            <BarChart
              data={getTasksChartData()}
              width={screenWidth - 80}
              height={200}
              yAxisLabel=""
              yAxisSuffix=""
              chartConfig={{
                ...chartConfig,
                color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
              }}
              style={styles.chart}
              fromZero
            />
          </Card.Content>
        </Card>

        {/* Motivation Distribution */}
        <Card style={styles.chartCard}>
          <Card.Content>
            <View style={styles.chartHeader}>
              <Icon name="pie-chart" size={24} color="#ec4899" />
              <Text style={styles.chartTitle}>モチベーション分布</Text>
            </View>
            <PieChart
              data={getMotivationDistribution()}
              width={screenWidth - 80}
              height={200}
              chartConfig={chartConfig}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              style={styles.chart}
            />
          </Card.Content>
        </Card>

        {/* Insights */}
        <Card style={styles.insightsCard}>
          <Card.Content>
            <View style={styles.chartHeader}>
              <Icon name="lightbulb" size={24} color="#f59e0b" />
              <Text style={styles.chartTitle}>今週のインサイト</Text>
            </View>
            <View style={styles.insights}>
              <View style={styles.insightItem}>
                <Icon name="thumb-up" size={20} color="#10b981" />
                <Text style={styles.insightText}>
                  {stats.streak}日連続でタスクを達成しています！素晴らしいペースです。
                </Text>
              </View>
              
              {stats.avgCompletionRate < 0.7 ? (
                <View style={styles.insightItem}>
                  <Icon name="info" size={20} color="#f59e0b" />
                  <Text style={styles.insightText}>
                    達成率が70%を下回っています。タスクの量を調整することを検討してみてください。
                  </Text>
                </View>
              ) : (
                <View style={styles.insightItem}>
                  <Icon name="star" size={20} color="#6366f1" />
                  <Text style={styles.insightText}>
                    高い達成率を維持しています。この調子で継続していきましょう！
                  </Text>
                </View>
              )}

              <View style={styles.insightItem}>
                <Icon name="schedule" size={20} color="#6b7280" />
                <Text style={styles.insightText}>
                  最も生産性が高いのは{progressData.length > 0 ? '平日' : '---'}のようです。
                </Text>
              </View>
            </View>
          </Card.Content>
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
    marginBottom: 20,
  },
  segmentedButtons: {
    backgroundColor: '#ffffff',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#ffffff',
  },
  statContent: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  chartCard: {
    marginHorizontal: 24,
    marginBottom: 24,
    backgroundColor: '#ffffff',
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginLeft: 8,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  insightsCard: {
    marginHorizontal: 24,
    marginBottom: 40,
    backgroundColor: '#ffffff',
  },
  insights: {
    gap: 16,
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  insightText: {
    flex: 1,
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginLeft: 12,
  },
});

export default ProgressScreen;