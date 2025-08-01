import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Card, Chip, FAB, ProgressBar } from 'react-native-paper';
import { Task } from '@/types';
import Icon from 'react-native-vector-icons/MaterialIcons';

const TasksScreen = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [selectedPriority, setSelectedPriority] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  useEffect(() => {
    // TODO: Fetch tasks from Firestore
    // Mock data for now
    const mockTasks: Task[] = [
      {
        id: '1',
        roadmapId: 'roadmap1',
        stepId: 'step1',
        title: 'Webライティングの基本記事を読む',
        description: 'SEO対応のWebライティングの基本を学習する',
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        completed: false,
        priority: 'high',
        createdAt: new Date()
      },
      {
        id: '2',
        roadmapId: 'roadmap1',
        stepId: 'step1',
        title: 'ライティング練習（500文字）',
        description: '指定のテーマで500文字程度の記事を書く練習',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        completed: true,
        priority: 'medium',
        createdAt: new Date()
      },
      {
        id: '3',
        roadmapId: 'roadmap1',
        stepId: 'step2',
        title: 'WordPressでブログサイト作成',
        description: 'ポートフォリオ用のWordPressサイトを作成',
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        completed: false,
        priority: 'high',
        createdAt: new Date()
      },
      {
        id: '4',
        roadmapId: 'roadmap1',
        stepId: 'step2',
        title: 'プロフィール記事の作成',
        description: '自己紹介とスキルをアピールする記事を作成',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        completed: false,
        priority: 'medium',
        createdAt: new Date()
      },
      {
        id: '5',
        roadmapId: 'roadmap1',
        stepId: 'step3',
        title: 'ランサーズに登録',
        description: 'プロフィール情報を入力してランサーズに登録',
        dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
        completed: false,
        priority: 'low',
        createdAt: new Date()
      }
    ];
    
    setTasks(mockTasks);
  }, []);

  const toggleTaskCompletion = (taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
    // TODO: Update in Firestore
  };

  const filteredTasks = tasks.filter(task => {
    if (selectedFilter === 'pending' && task.completed) return false;
    if (selectedFilter === 'completed' && !task.completed) return false;
    if (selectedPriority !== 'all' && task.priority !== selectedPriority) return false;
    return true;
  });

  const getTaskStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const overdue = tasks.filter(t => !t.completed && new Date(t.dueDate) < new Date()).length;
    
    return { total, completed, pending, overdue };
  };

  const stats = getTaskStats();
  const completionRate = stats.total > 0 ? stats.completed / stats.total : 0;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'remove';
      case 'low': return 'expand-more';
      default: return 'remove';
    }
  };

  const isOverdue = (task: Task) => {
    return !task.completed && new Date(task.dueDate) < new Date();
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return '今日';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return '明日';
    } else {
      return `${date.getMonth() + 1}/${date.getDate()}`;
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>タスク管理</Text>
          
          {/* Stats */}
          <Card style={styles.statsCard}>
            <Card.Content>
              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>{stats.completed}</Text>
                  <Text style={styles.statLabel}>完了</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>{stats.pending}</Text>
                  <Text style={styles.statLabel}>未完了</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={[styles.statNumber, stats.overdue > 0 && styles.overdueNumber]}>
                    {stats.overdue}
                  </Text>
                  <Text style={styles.statLabel}>期限切れ</Text>
                </View>
              </View>
              <View style={styles.progressSection}>
                <Text style={styles.progressText}>
                  完了率: {Math.round(completionRate * 100)}%
                </Text>
                <ProgressBar 
                  progress={completionRate} 
                  color="#10b981" 
                  style={styles.progressBar} 
                />
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Filters */}
        <View style={styles.filtersContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.filters}>
              <Chip
                selected={selectedFilter === 'all'}
                onPress={() => setSelectedFilter('all')}
                style={styles.filterChip}
              >
                すべて
              </Chip>
              <Chip
                selected={selectedFilter === 'pending'}
                onPress={() => setSelectedFilter('pending')}
                style={styles.filterChip}
              >
                未完了
              </Chip>
              <Chip
                selected={selectedFilter === 'completed'}
                onPress={() => setSelectedFilter('completed')}
                style={styles.filterChip}
              >
                完了済み
              </Chip>
              <Chip
                selected={selectedPriority === 'high'}
                onPress={() => setSelectedPriority(selectedPriority === 'high' ? 'all' : 'high')}
                style={[styles.filterChip, styles.priorityHigh]}
              >
                重要
              </Chip>
              <Chip
                selected={selectedPriority === 'medium'}
                onPress={() => setSelectedPriority(selectedPriority === 'medium' ? 'all' : 'medium')}
                style={[styles.filterChip, styles.priorityMedium]}
              >
                普通
              </Chip>
              <Chip
                selected={selectedPriority === 'low'}
                onPress={() => setSelectedPriority(selectedPriority === 'low' ? 'all' : 'low')}
                style={[styles.filterChip, styles.priorityLow]}
              >
                低
              </Chip>
            </View>
          </ScrollView>
        </View>

        {/* Tasks List */}
        <View style={styles.tasksContainer}>
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <Card key={task.id} style={[
                styles.taskCard,
                task.completed && styles.completedTask,
                isOverdue(task) && styles.overdueTask
              ]}>
                <TouchableOpacity
                  onPress={() => toggleTaskCompletion(task.id)}
                  style={styles.taskContent}
                >
                  <View style={styles.taskHeader}>
                    <Icon
                      name={task.completed ? "check-circle" : "radio-button-unchecked"}
                      size={24}
                      color={task.completed ? "#10b981" : "#9ca3af"}
                    />
                    <View style={styles.taskInfo}>
                      <Text style={[
                        styles.taskTitle,
                        task.completed && styles.taskCompleted
                      ]}>
                        {task.title}
                      </Text>
                      <Text style={styles.taskDescription} numberOfLines={2}>
                        {task.description}
                      </Text>
                    </View>
                  </View>
                  
                  <View style={styles.taskMeta}>
                    <View style={styles.taskMetaLeft}>
                      <View style={styles.priorityIndicator}>
                        <Icon
                          name={getPriorityIcon(task.priority)}
                          size={16}
                          color={getPriorityColor(task.priority)}
                        />
                        <Text style={[
                          styles.priorityText,
                          { color: getPriorityColor(task.priority) }
                        ]}>
                          {task.priority === 'high' ? '重要' : 
                           task.priority === 'medium' ? '普通' : '低'}
                        </Text>
                      </View>
                    </View>
                    <Text style={[
                      styles.dueDate,
                      isOverdue(task) && styles.overdueDateText
                    ]}>
                      {isOverdue(task) && !task.completed ? '期限切れ: ' : ''}
                      {formatDate(new Date(task.dueDate))}
                    </Text>
                  </View>
                </TouchableOpacity>
              </Card>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Icon name="assignment-turned-in" size={64} color="#9ca3af" />
              <Text style={styles.emptyStateText}>
                {selectedFilter === 'completed' ? 
                  '完了したタスクはありません' : 
                  'タスクはありません'
                }
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* FAB for creating new task */}
      <FAB
        icon="add"
        style={styles.fab}
        onPress={() => {
          // TODO: Navigate to create task screen
          console.log('Create new task');
        }}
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
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  statsCard: {
    backgroundColor: '#ffffff',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  overdueNumber: {
    color: '#ef4444',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  progressSection: {
    marginTop: 8,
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
  filtersContainer: {
    marginBottom: 16,
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 8,
  },
  filterChip: {
    backgroundColor: '#f3f4f6',
  },
  priorityHigh: {
    backgroundColor: '#fef2f2',
  },
  priorityMedium: {
    backgroundColor: '#fffbeb',
  },
  priorityLow: {
    backgroundColor: '#f0fdf4',
  },
  tasksContainer: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  taskCard: {
    marginBottom: 12,
    backgroundColor: '#ffffff',
  },
  completedTask: {
    opacity: 0.7,
  },
  overdueTask: {
    borderLeftWidth: 4,
    borderLeftColor: '#ef4444',
  },
  taskContent: {
    padding: 16,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  taskInfo: {
    flex: 1,
    marginLeft: 12,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 4,
  },
  taskCompleted: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },
  taskDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  taskMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskMetaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
  dueDate: {
    fontSize: 12,
    color: '#6b7280',
  },
  overdueDateText: {
    color: '#ef4444',
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#9ca3af',
    marginTop: 16,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6366f1',
  },
});

export default TasksScreen;