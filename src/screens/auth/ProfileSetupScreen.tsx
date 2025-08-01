import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Chip, SegmentedButtons } from 'react-native-paper';
import { useAuth } from '@/services/AuthContext';
import { UserProfile } from '@/types';

const SIDE_JOB_OPTIONS = [
  'ライティング', 'ブログ', '動画編集', 'デザイン', 'プログラミング',
  'せどり', 'ハンドメイド', 'オンライン講師', 'コンサルティング', '翻訳'
];

const SKILL_OPTIONS = [
  'パソコン基本操作', 'Excel/スプレッドシート', 'PowerPoint/プレゼン',
  'Photoshop', 'Illustrator', 'HTML/CSS', 'JavaScript', 'Python',
  '英語', '中国語', 'マーケティング', 'SNS運用', '営業', '企画'
];

const ProfileSetupScreen = () => {
  const { updateUserProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  
  // Profile state
  const [occupation, setOccupation] = useState('');
  const [desiredSideJob, setDesiredSideJob] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [experience, setExperience] = useState('beginner');
  const [availableTime, setAvailableTime] = useState('');
  const [goals, setGoals] = useState('');
  const [currentIncome, setCurrentIncome] = useState('');
  const [targetIncome, setTargetIncome] = useState('');

  const toggleSelection = (item: string, selectedItems: string[], setSelectedItems: (items: string[]) => void) => {
    if (selectedItems.includes(item)) {
      setSelectedItems(selectedItems.filter(i => i !== item));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const handleComplete = async () => {
    if (!occupation || desiredSideJob.length === 0 || !availableTime || !goals) {
      Alert.alert('エラー', '必須項目をすべて入力してください');
      return;
    }

    const profile: UserProfile = {
      occupation,
      desiredSideJob,
      skills,
      experience,
      availableTime: parseInt(availableTime) || 0,
      goals,
      currentIncome: parseInt(currentIncome) || 0,
      targetIncome: parseInt(targetIncome) || 0,
    };

    setLoading(true);
    try {
      await updateUserProfile({ 
        profileCompleted: true,
        // Store profile data in user document
        ...profile 
      });
    } catch (error: any) {
      Alert.alert('エラー', 'プロフィールの保存に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>プロフィール設定</Text>
        <Text style={styles.subtitle}>あなたに最適な副業プランを作成するために、プロフィールを設定してください</Text>
      </View>

      <View style={styles.form}>
        {/* 職業 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>現在の職業 *</Text>
          <TextInput
            value={occupation}
            onChangeText={setOccupation}
            mode="outlined"
            placeholder="例: 会社員、主婦、学生"
            style={styles.input}
          />
        </View>

        {/* 希望する副業 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>興味のある副業 * (複数選択可)</Text>
          <View style={styles.chipContainer}>
            {SIDE_JOB_OPTIONS.map((job) => (
              <Chip
                key={job}
                selected={desiredSideJob.includes(job)}
                onPress={() => toggleSelection(job, desiredSideJob, setDesiredSideJob)}
                style={styles.chip}
              >
                {job}
              </Chip>
            ))}
          </View>
        </View>

        {/* スキル・経験 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>現在のスキル (複数選択可)</Text>
          <View style={styles.chipContainer}>
            {SKILL_OPTIONS.map((skill) => (
              <Chip
                key={skill}
                selected={skills.includes(skill)}
                onPress={() => toggleSelection(skill, skills, setSkills)}
                style={styles.chip}
              >
                {skill}
              </Chip>
            ))}
          </View>
        </View>

        {/* 副業経験 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>副業経験</Text>
          <SegmentedButtons
            value={experience}
            onValueChange={setExperience}
            buttons={[
              { value: 'beginner', label: '初心者' },
              { value: 'intermediate', label: '経験あり' },
              { value: 'advanced', label: '上級者' },
            ]}
          />
        </View>

        {/* 利用可能時間 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>週の利用可能時間 *</Text>
          <TextInput
            value={availableTime}
            onChangeText={setAvailableTime}
            mode="outlined"
            placeholder="10"
            keyboardType="numeric"
            right={<TextInput.Affix text="時間" />}
            style={styles.input}
          />
        </View>

        {/* 目標 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>副業の目標 *</Text>
          <TextInput
            value={goals}
            onChangeText={setGoals}
            mode="outlined"
            placeholder="例: 月5万円の収入を得たい、スキルを身につけたい"
            multiline
            numberOfLines={3}
            style={styles.input}
          />
        </View>

        {/* 現在の収入 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>現在の月収 (任意)</Text>
          <TextInput
            value={currentIncome}
            onChangeText={setCurrentIncome}
            mode="outlined"
            placeholder="300000"
            keyboardType="numeric"
            right={<TextInput.Affix text="円" />}
            style={styles.input}
          />
        </View>

        {/* 目標収入 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>副業の目標月収 (任意)</Text>
          <TextInput
            value={targetIncome}
            onChangeText={setTargetIncome}
            mode="outlined"
            placeholder="50000"
            keyboardType="numeric"
            right={<TextInput.Affix text="円" />}
            style={styles.input}
          />
        </View>

        <Button
          mode="contained"
          onPress={handleComplete}
          loading={loading}
          disabled={loading}
          style={styles.button}
          contentStyle={styles.buttonContent}
        >
          プロフィール設定完了
        </Button>
      </View>
    </ScrollView>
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  form: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#ffffff',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    marginTop: 16,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});

export default ProfileSetupScreen;