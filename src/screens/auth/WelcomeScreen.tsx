import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '@/types';

type WelcomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Welcome'>;

const WelcomeScreen = () => {
  const navigation = useNavigation<WelcomeScreenNavigationProp>();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image 
          source={{ uri: 'https://via.placeholder.com/150x150/6366f1/ffffff?text=Logo' }}
          style={styles.logo}
        />
        <Text style={styles.title}>副業ロードマップAI</Text>
        <Text style={styles.subtitle}>
          あなたに最適な副業プランを{'\n'}
          AIが自動生成します
        </Text>
        <Text style={styles.description}>
          • 個人に合わせたロードマップ{'\n'}
          • 週次タスク管理{'\n'}
          • AIコーチングチャット{'\n'}
          • 成長の可視化
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('Register')}
          style={styles.primaryButton}
          contentStyle={styles.buttonContent}
        >
          新規登録
        </Button>
        <Button
          mode="outlined"
          onPress={() => navigation.navigate('Login')}
          style={styles.secondaryButton}
          contentStyle={styles.buttonContent}
        >
          ログイン
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },
  content: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 26,
  },
  description: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'left',
    lineHeight: 24,
  },
  buttonContainer: {
    gap: 16,
  },
  primaryButton: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
  },
  secondaryButton: {
    borderColor: '#6366f1',
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});

export default WelcomeScreen;