import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Card, Button, Chip, ProgressBar } from 'react-native-paper';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList, Roadmap, RoadmapStep } from '@/types';
import Icon from 'react-native-vector-icons/MaterialIcons';

type RoadmapScreenRouteProp = RouteProp<RootStackParamList, 'Roadmap'>;

const RoadmapScreen = () => {
  const route = useRoute<RoadmapScreenRouteProp>();
  const { roadmapId } = route.params;
  
  // Mock data - In real app, fetch from Firestore using roadmapId
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set());

  useEffect(() => {
    // TODO: Fetch roadmap from Firestore
    // For now, use mock data
    const mockRoadmap: Roadmap = {
      id: roadmapId,
      userId: 'user123',
      category: 'ライティング',
      title: 'Webライターとして月5万円稼ぐロードマップ',
      description: '未経験からWebライターとして継続的に月5万円の収入を得るための実践的なロードマップです。',
      totalDuration: 90,
      steps: [
        {
          id: 'step1',
          title: 'ライティング基礎スキルの習得',
          description: 'Webライティングの基本的なスキルとSEOの知識を身につけます。',
          estimatedDuration: 14,
          order: 1,
          completed: true,
          resources: [
            {
              type: 'article',
              title: 'Webライティング基礎講座',
              url: 'https://example.com/writing-basics',
              description: 'Webライティングの基本的な技術を学べる記事'
            },
            {
              type: 'video',
              title: 'SEO基礎講座',
              url: 'https://example.com/seo-basics',
              description: 'SEOの基本概念を動画で学習'
            }
          ]
        },
        {
          id: 'step2',
          title: 'ポートフォリオサイトの作成',
          description: '自分のスキルをアピールするためのポートフォリオサイトを作成します。',
          estimatedDuration: 7,
          order: 2,
          completed: false,
          resources: [
            {
              type: 'tool',
              title: 'WordPress',
              url: 'https://wordpress.com',
              description: '無料でポートフォリオサイトを作成できるツール'
            }
          ]
        },
        {
          id: 'step3',
          title: 'クラウドソーシングサイトへの登録',
          description: 'ランサーズやクラウドワークスなどに登録し、案件獲得の準備をします。',
          estimatedDuration: 3,
          order: 3,
          completed: false,
          resources: [
            {
              type: 'tool',
              title: 'ランサーズ',
              url: 'https://lancers.jp',
              description: '国内最大級のクラウドソーシングサイト'
            },
            {
              type: 'tool',
              title: 'クラウドワークス',
              url: 'https://crowdworks.jp',
              description: '案件数豊富なクラウドソーシングサイト'
            }
          ]
        },
        {
          id: 'step4',
          title: '初回案件の獲得と実施',
          description: '低単価でも実績を作るため、初回案件を獲得して完遂します。',
          estimatedDuration: 21,
          order: 4,
          completed: false,
          resources: []
        },
        {
          id: 'step5',
          title: '継続案件の獲得と単価アップ',
          description: '実績を基に継続案件を獲得し、徐々に単価を上げていきます。',
          estimatedDuration: 45,
          order: 5,
          completed: false,
          resources: []
        }
      ],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    setRoadmap(mockRoadmap);
  }, [roadmapId]);

  const toggleStepExpansion = (stepId: string) => {
    const newExpandedSteps = new Set(expandedSteps);
    if (expandedSteps.has(stepId)) {
      newExpandedSteps.delete(stepId);
    } else {
      newExpandedSteps.add(stepId);
    }
    setExpandedSteps(newExpandedSteps);
  };

  const toggleStepCompletion = (stepId: string) => {
    if (!roadmap) return;
    
    const updatedSteps = roadmap.steps.map(step => 
      step.id === stepId ? { ...step, completed: !step.completed } : step
    );
    
    setRoadmap({ ...roadmap, steps: updatedSteps });
    // TODO: Update in Firestore
  };

  const openResource = (url: string) => {
    // TODO: Open URL in browser
    console.log('Opening:', url);
  };

  if (!roadmap) {
    return (
      <View style={styles.container}>
        <Text>ロードマップを読み込み中...</Text>
      </View>
    );
  }

  const completedSteps = roadmap.steps.filter(step => step.completed).length;
  const totalSteps = roadmap.steps.length;
  const progress = totalSteps > 0 ? completedSteps / totalSteps : 0;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Chip icon="category" style={styles.categoryChip}>
            {roadmap.category}
          </Chip>
          <Text style={styles.title}>{roadmap.title}</Text>
          <Text style={styles.description}>{roadmap.description}</Text>
          
          {/* Progress */}
          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressText}>
                進捗: {completedSteps}/{totalSteps} ステップ完了
              </Text>
              <Text style={styles.progressPercentage}>
                {Math.round(progress * 100)}%
              </Text>
            </View>
            <ProgressBar 
              progress={progress} 
              color="#6366f1" 
              style={styles.progressBar} 
            />
          </View>
        </View>

        {/* Steps */}
        <View style={styles.stepsContainer}>
          {roadmap.steps.map((step, index) => (
            <Card key={step.id} style={styles.stepCard}>
              <TouchableOpacity
                onPress={() => toggleStepExpansion(step.id)}
                style={styles.stepHeader}
              >
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{step.order}</Text>
                </View>
                <View style={styles.stepInfo}>
                  <Text style={[styles.stepTitle, step.completed && styles.stepCompleted]}>
                    {step.title}
                  </Text>
                  <Text style={styles.stepDuration}>
                    推定期間: {step.estimatedDuration}日
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => toggleStepCompletion(step.id)}
                  style={styles.checkButton}
                >
                  <Icon
                    name={step.completed ? "check-circle" : "radio-button-unchecked"}
                    size={24}
                    color={step.completed ? "#10b981" : "#9ca3af"}
                  />
                </TouchableOpacity>
              </TouchableOpacity>

              {expandedSteps.has(step.id) && (
                <View style={styles.stepContent}>
                  <Text style={styles.stepDescription}>{step.description}</Text>
                  
                  {step.resources.length > 0 && (
                    <View style={styles.resourcesSection}>
                      <Text style={styles.resourcesTitle}>リソース</Text>
                      {step.resources.map((resource, resourceIndex) => (
                        <TouchableOpacity
                          key={resourceIndex}
                          onPress={() => openResource(resource.url)}
                          style={styles.resourceItem}
                        >
                          <Icon
                            name={
                              resource.type === 'article' ? 'article' :
                              resource.type === 'video' ? 'play-circle' :
                              resource.type === 'course' ? 'school' : 'build'
                            }
                            size={20}
                            color="#6366f1"
                          />
                          <View style={styles.resourceInfo}>
                            <Text style={styles.resourceTitle}>{resource.title}</Text>
                            {resource.description && (
                              <Text style={styles.resourceDescription}>
                                {resource.description}
                              </Text>
                            )}
                          </View>
                          <Icon name="open-in-new" size={16} color="#9ca3af" />
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              )}
            </Card>
          ))}
        </View>

        {/* Timeline Info */}
        <Card style={styles.timelineCard}>
          <Card.Content>
            <View style={styles.timelineHeader}>
              <Icon name="schedule" size={24} color="#6366f1" />
              <Text style={styles.timelineTitle}>想定スケジュール</Text>
            </View>
            <Text style={styles.timelineText}>
              総期間: {roadmap.totalDuration}日（約{Math.ceil(roadmap.totalDuration / 30)}ヶ月）
            </Text>
            <Text style={styles.timelineNote}>
              ※個人のペースにより期間は前後する場合があります
            </Text>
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
  categoryChip: {
    alignSelf: 'flex-start',
    marginBottom: 12,
    backgroundColor: '#e0e7ff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
    lineHeight: 32,
  },
  description: {
    fontSize: 16,
    color: '#6b7280',
    lineHeight: 24,
    marginBottom: 24,
  },
  progressSection: {
    marginBottom: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 14,
    color: '#374151',
  },
  progressPercentage: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366f1',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  stepsContainer: {
    paddingHorizontal: 24,
  },
  stepCard: {
    marginBottom: 12,
    backgroundColor: '#ffffff',
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#6366f1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  stepInfo: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 4,
  },
  stepCompleted: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },
  stepDuration: {
    fontSize: 12,
    color: '#6b7280',
  },
  checkButton: {
    padding: 4,
  },
  stepContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  stepDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  resourcesSection: {
    marginTop: 8,
  },
  resourcesTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    marginBottom: 8,
  },
  resourceInfo: {
    flex: 1,
    marginLeft: 12,
  },
  resourceTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1f2937',
  },
  resourceDescription: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  timelineCard: {
    marginHorizontal: 24,
    marginBottom: 24,
    backgroundColor: '#ffffff',
  },
  timelineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
    marginLeft: 8,
  },
  timelineText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
  },
  timelineNote: {
    fontSize: 12,
    color: '#9ca3af',
    fontStyle: 'italic',
  },
});

export default RoadmapScreen;