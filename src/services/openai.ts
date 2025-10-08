import OpenAI from 'openai';
import Constants from 'expo-constants';
import { UserProfile, Roadmap, RoadmapStep, Task, ChatMessage } from '@/types';

const apiKey = Constants.expoConfig?.extra?.openaiApiKey;

if (!apiKey) {
  throw new Error('OpenAI API key is not configured. Please check your .env file and app.json');
}

const openai = new OpenAI({
  apiKey,
  dangerouslyAllowBrowser: true, // Required for React Native
});

export class OpenAIService {
  static async generateRoadmap(userProfile: UserProfile): Promise<Roadmap> {
    const prompt = `
あなたは副業コンサルタントのAIです。以下のユーザープロフィールに基づいて、詳細な副業ロードマップを生成してください。

ユーザープロフィール:
- 職業: ${userProfile.occupation}
- 希望する副業: ${userProfile.desiredSideJob.join(', ')}
- スキル: ${userProfile.skills.join(', ')}
- 経験: ${userProfile.experience}
- 利用可能時間: 週${userProfile.availableTime}時間
- 目標: ${userProfile.goals}
- 現在の収入: ${userProfile.currentIncome}円
- 目標収入: ${userProfile.targetIncome}円

以下のJSON形式でロードマップを返してください:
{
  "title": "ロードマップのタイトル",
  "description": "ロードマップの説明",
  "category": "副業カテゴリー",
  "totalDuration": 日数,
  "steps": [
    {
      "title": "ステップタイトル",
      "description": "ステップの詳細説明",
      "estimatedDuration": 推定日数,
      "order": 順序番号,
      "resources": [
        {
          "type": "article|video|course|tool",
          "title": "リソースタイトル",
          "url": "URL（実際のものでなくても可）",
          "description": "リソースの説明"
        }
      ]
    }
  ]
}

実用的で実現可能なロードマップを作成してください。
`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          { role: 'system', content: 'あなたは経験豊富な副業コンサルタントです。' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 2000
      });

      const content = response.choices[0].message.content;
      if (!content) throw new Error('No response from OpenAI');

      let roadmapData;
      try {
        roadmapData = JSON.parse(content);
      } catch (parseError) {
        console.error('Failed to parse OpenAI response:', content);
        throw new Error('AIからの応答形式が不正です');
      }

      // Validate required fields
      if (!roadmapData.title || !roadmapData.steps || !Array.isArray(roadmapData.steps)) {
        throw new Error('AIからの応答に必要な情報が含まれていません');
      }

      // Add required fields
      roadmapData.id = Date.now().toString();
      roadmapData.userId = '';  // Will be set by caller
      roadmapData.createdAt = new Date();
      roadmapData.updatedAt = new Date();

      // Add IDs to steps
      roadmapData.steps = roadmapData.steps.map((step: any, index: number) => ({
        ...step,
        id: `${roadmapData.id}_step_${index}`,
        completed: false
      }));

      return roadmapData as Roadmap;
    } catch (error) {
      console.error('Failed to generate roadmap:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('ロードマップの生成に失敗しました');
    }
  }

  static async generateWeeklyTasks(roadmap: Roadmap, currentStep: number): Promise<Task[]> {
    const currentRoadmapStep = roadmap.steps[currentStep];
    if (!currentRoadmapStep) return [];

    const prompt = `
以下のロードマップステップに基づいて、今週実行すべき具体的なタスクを5-7個生成してください。

ステップ情報:
- タイトル: ${currentRoadmapStep.title}
- 説明: ${currentRoadmapStep.description}
- 推定期間: ${currentRoadmapStep.estimatedDuration}日

以下のJSON形式でタスクリストを返してください:
{
  "tasks": [
    {
      "title": "タスクのタイトル",
      "description": "タスクの詳細説明",
      "priority": "low|medium|high",
      "estimatedHours": 推定時間
    }
  ]
}

実行可能で具体的なタスクを作成してください。
`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          { role: 'system', content: 'あなたは副業コーチです。実行可能な週次タスクを作成してください。' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 1000
      });

      const content = response.choices[0].message.content;
      if (!content) throw new Error('No response from OpenAI');

      let tasksData;
      try {
        tasksData = JSON.parse(content);
      } catch (parseError) {
        console.error('Failed to parse OpenAI response:', content);
        throw new Error('AIからの応答形式が不正です');
      }

      // Validate response
      if (!tasksData.tasks || !Array.isArray(tasksData.tasks)) {
        throw new Error('AIからの応答に必要な情報が含まれていません');
      }

      // Add required fields
      const tasks: Task[] = tasksData.tasks.map((task: any, index: number) => ({
        id: `${roadmap.id}_task_${Date.now()}_${index}`,
        roadmapId: roadmap.id,
        stepId: currentRoadmapStep.id,
        title: task.title,
        description: task.description,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
        completed: false,
        priority: task.priority,
        createdAt: new Date()
      }));

      return tasks;
    } catch (error) {
      console.error('Failed to generate weekly tasks:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('週次タスクの生成に失敗しました');
    }
  }

  static async chatWithAI(message: string, history: ChatMessage[], userProfile?: UserProfile): Promise<string> {
    const systemPrompt = `
あなたは副業コーチのAIアシスタントです。ユーザーの副業に関する質問や悩みに対して、親身になってアドバイスしてください。

特徴:
- 親しみやすく、励ましの言葉をかける
- 具体的で実行可能なアドバイスを提供
- ユーザーのモチベーション維持を重視
- 副業に関する最新のトレンドや情報を提供

${userProfile ? `
ユーザー情報:
- 職業: ${userProfile.occupation}
- 希望副業: ${userProfile.desiredSideJob.join(', ')}
- 利用可能時間: 週${userProfile.availableTime}時間
` : ''}

日本語で返答してください。
`;

    try {
      const messages = [
        { role: 'system' as const, content: systemPrompt },
        ...history.map(msg => ({
          role: msg.role as 'user' | 'assistant',
          content: msg.content
        })),
        { role: 'user' as const, content: message }
      ];

      const response = await openai.chat.completions.create({
        model: 'gpt-4',
        messages,
        temperature: 0.8,
        max_tokens: 800
      });

      return response.choices[0].message.content || 'すみません、回答を生成できませんでした。';
    } catch (error) {
      console.error('Failed to chat with AI:', error);
      throw new Error('AIとのチャットに失敗しました');
    }
  }
}