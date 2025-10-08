import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert
} from 'react-native';
import { TextInput, Button, Card, Chip } from 'react-native-paper';
import { doc, getDoc, setDoc, increment } from 'firebase/firestore';
import { useAuth } from '@/services/AuthContext';
import { useSubscription } from '@/services/SubscriptionContext';
import { OpenAIService } from '@/services/openai';
import { db } from '@/services/firebase';
import { ChatMessage } from '@/types';
import Icon from 'react-native-vector-icons/MaterialIcons';

const QUICK_QUESTIONS = [
  '今日やるべきことを教えて',
  'モチベーションが下がっています',
  '副業の進め方がわからない',
  '時間の使い方を教えて',
  '継続するコツは？'
];

const ChatScreen = () => {
  const { currentUser } = useAuth();
  const { isPremium } = useSubscription();
  
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [monthlyUsage, setMonthlyUsage] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const MAX_FREE_MESSAGES = 5;
  const MAX_PREMIUM_MESSAGES = 30;

  useEffect(() => {
    // Load chat history and usage from storage/Firestore
    loadChatHistory();
  }, []);

  useEffect(() => {
    // Auto-scroll to bottom when new messages are added
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const loadChatHistory = async () => {
    if (!currentUser) return;

    try {
      // Load monthly usage from Firestore
      const now = new Date();
      const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
      const usageDoc = await getDoc(doc(db, 'users', currentUser.id, 'usage', monthKey));

      if (usageDoc.exists()) {
        setMonthlyUsage(usageDoc.data().chatCount || 0);
      }

      // For now, add a welcome message
      const welcomeMessage: ChatMessage = {
        id: '1',
        userId: currentUser.id,
        content: 'こんにちは！副業に関するご質問やお悩みがあれば、お気軽にお聞かせください。あなたの副業成功をサポートします！',
        role: 'assistant',
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
  };

  const canSendMessage = () => {
    if (isPremium) {
      return monthlyUsage < MAX_PREMIUM_MESSAGES;
    } else {
      return monthlyUsage < MAX_FREE_MESSAGES;
    }
  };

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    
    if (!canSendMessage()) {
      if (isPremium) {
        Alert.alert(
          '利用上限',
          'プレミアム会員の月間利用上限（30回）に達しました。来月まで少しお待ちください。'
        );
      } else {
        Alert.alert(
          '利用上限',
          '無料プランの月間利用上限（5回）に達しました。プレミアムプランにアップグレードすると月30回まで利用できます。',
          [
            { text: 'キャンセル', style: 'cancel' },
            { text: 'アップグレード', onPress: () => {
              // TODO: Navigate to subscription screen
            }}
          ]
        );
      }
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: currentUser?.id || '',
      content: text,
      role: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    try {
      const aiResponse = await OpenAIService.chatWithAI(text, messages, currentUser?.profile);

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        userId: currentUser?.id || '',
        content: aiResponse,
        role: 'assistant',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);

      // Update usage in Firestore
      if (currentUser) {
        const now = new Date();
        const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
        const usageRef = doc(db, 'users', currentUser.id, 'usage', monthKey);

        await setDoc(usageRef, {
          chatCount: increment(1),
          lastUpdated: now
        }, { merge: true });

        setMonthlyUsage(prev => prev + 1);
      }
    } catch (error: any) {
      Alert.alert('エラー', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    sendMessage(question);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ja-JP', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const renderMessage = (message: ChatMessage) => {
    const isUser = message.role === 'user';
    
    return (
      <View
        key={message.id}
        style={[
          styles.messageContainer,
          isUser ? styles.userMessageContainer : styles.assistantMessageContainer
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            isUser ? styles.userMessageBubble : styles.assistantMessageBubble
          ]}
        >
          <Text
            style={[
              styles.messageText,
              isUser ? styles.userMessageText : styles.assistantMessageText
            ]}
          >
            {message.content}
          </Text>
          <Text
            style={[
              styles.messageTime,
              isUser ? styles.userMessageTime : styles.assistantMessageTime
            ]}
          >
            {formatTime(message.timestamp)}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Icon name="smart-toy" size={24} color="#6366f1" />
          <Text style={styles.headerTitle}>AI副業コーチ</Text>
        </View>
        <View style={styles.usageContainer}>
          <Text style={styles.usageText}>
            今月の利用: {monthlyUsage}/{isPremium ? MAX_PREMIUM_MESSAGES : MAX_FREE_MESSAGES}回
          </Text>
          <View style={[
            styles.usageBar,
            { 
              width: `${(monthlyUsage / (isPremium ? MAX_PREMIUM_MESSAGES : MAX_FREE_MESSAGES)) * 100}%`,
              backgroundColor: monthlyUsage >= (isPremium ? MAX_PREMIUM_MESSAGES : MAX_FREE_MESSAGES) * 0.8 ? '#ef4444' : '#6366f1'
            }
          ]} />
        </View>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.messagesContent}
      >
        {messages.map(renderMessage)}
        
        {loading && (
          <View style={styles.loadingContainer}>
            <View style={styles.loadingBubble}>
              <View style={styles.typingIndicator}>
                <View style={[styles.dot, styles.dot1]} />
                <View style={[styles.dot, styles.dot2]} />
                <View style={[styles.dot, styles.dot3]} />
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Quick Questions */}
      {messages.length <= 1 && (
        <View style={styles.quickQuestionsContainer}>
          <Text style={styles.quickQuestionsTitle}>よくある質問</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.quickQuestions}>
              {QUICK_QUESTIONS.map((question, index) => (
                <Chip
                  key={index}
                  onPress={() => handleQuickQuestion(question)}
                  style={styles.quickQuestionChip}
                  disabled={!canSendMessage()}
                >
                  {question}
                </Chip>
              ))}
            </View>
          </ScrollView>
        </View>
      )}

      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          value={inputText}
          onChangeText={setInputText}
          placeholder="メッセージを入力..."
          mode="outlined"
          multiline
          style={styles.textInput}
          disabled={!canSendMessage()}
          right={
            <TextInput.Icon
              icon="send"
              onPress={() => sendMessage(inputText)}
              disabled={!inputText.trim() || loading || !canSendMessage()}
            />
          }
        />
        
        {!canSendMessage() && (
          <Text style={styles.limitText}>
            {isPremium ? 
              'プレミアム会員の月間利用上限に達しました' : 
              '無料プランの利用上限です。プレミアムで月30回まで利用可能'
            }
          </Text>
        )}
      </View>
    </KeyboardAvoidingView>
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
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginLeft: 8,
  },
  usageContainer: {
    position: 'relative',
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    padding: 8,
  },
  usageText: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  usageBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: 2,
    borderRadius: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    paddingVertical: 16,
  },
  messageContainer: {
    marginBottom: 16,
    paddingHorizontal: 24,
  },
  userMessageContainer: {
    alignItems: 'flex-end',
  },
  assistantMessageContainer: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  userMessageBubble: {
    backgroundColor: '#6366f1',
    borderBottomRightRadius: 4,
  },
  assistantMessageBubble: {
    backgroundColor: '#ffffff',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userMessageText: {
    color: '#ffffff',
  },
  assistantMessageText: {
    color: '#1f2937',
  },
  messageTime: {
    fontSize: 11,
    marginTop: 4,
  },
  userMessageTime: {
    color: '#c7d2fe',
    textAlign: 'right',
  },
  assistantMessageTime: {
    color: '#9ca3af',
  },
  loadingContainer: {
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  loadingBubble: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#9ca3af',
    marginHorizontal: 2,
  },
  dot1: {
    // Animation would be added here
  },
  dot2: {
    // Animation would be added here
  },
  dot3: {
    // Animation would be added here
  },
  quickQuestionsContainer: {
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  quickQuestionsTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 12,
    paddingHorizontal: 24,
  },
  quickQuestions: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 8,
  },
  quickQuestionChip: {
    backgroundColor: '#f3f4f6',
  },
  inputContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  textInput: {
    backgroundColor: '#ffffff',
    maxHeight: 100,
  },
  limitText: {
    fontSize: 12,
    color: '#ef4444',
    marginTop: 8,
    textAlign: 'center',
  },
});

export default ChatScreen;