
import { GoogleGenAI, Type } from "@google/genai";
import { StudyItem } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateStudyGuide = async (): Promise<StudyItem[]> => {
  try {
    const prompt = `あなたは日本の国家試験である「基本情報技術者試験」の優秀な講師です。受験者が効率的に学習できるように、学習コンテンツを作成してください。
以下の要件に従ってください。
1. 試験範囲から、特に重要な学習トピックを10個選んでください。テクノロジ系、マネジメント系、ストラテジ系からバランス良く選出してください。
2. 各トピックについて、以下の4つのキーを持つオブジェクトを生成してください。
   - topic: 学習トピック名 (例: 「ネットワークの基礎」)
   - explanation: トピックの要点を簡潔にまとめた解説文。初心者にも分かりやすいように、比喩や具体例を交えながら平易な言葉で200字程度で説明してください。
   - question: 'explanation'の内容を正しく理解しているか確認するための、記述式の簡単な問題文。
   - answer: 'question'に対する明確な解答。
3. 全体をJSON配列として出力してください。`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              topic: {
                type: Type.STRING,
                description: "学習トピック名",
              },
              explanation: {
                type: Type.STRING,
                description: "トピックの簡潔な解説文",
              },
              question: {
                type: Type.STRING,
                description: "解説内容の理解度を確認する問題",
              },
              answer: {
                type: Type.STRING,
                description: "問題に対する解答",
              },
            },
            required: ["topic", "explanation", "question", "answer"],
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const studyData = JSON.parse(jsonText);
    
    // Basic validation
    if (!Array.isArray(studyData) || studyData.length === 0) {
        throw new Error("Generated data is not a valid array.");
    }
    
    return studyData as StudyItem[];

  } catch (error) {
    console.error("Error generating study guide:", error);
    throw new Error("Failed to generate study content. Please check your API key and try again.");
  }
};
