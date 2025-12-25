
import { GoogleGenAI, Type } from "@google/genai";
import { Task, NewsItem } from "../types";

export const getAIAdvice = async (tasks: Task[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-2.5-flash-lite-latest";

  const taskList = tasks
    .map(t => `- ${t.name} (分類: ${t.category}, 優先級: ${t.priority}星, 狀態: ${t.completed ? '已完成' : '未完成'})`)
    .join('\n');

  const prompt = `
    你是一位資深的《最終幻想14》(FFXIV) 導師。
    以下是玩家今天的待辦清單：
    ${taskList}

    請針對這些清單提供簡短、活潑的優化建議（最多3點）。
    語氣要像莫古力(Moogle)或拉拉肥(Lalafell)一樣可愛。
    如果有些高優先級的任務還沒做，請溫馨提醒。
    請用繁體中文回答，並使用一些可愛的表情符號。
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.7,
        maxOutputTokens: 250,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "庫啵！通訊似乎斷開了，請稍後再試！";
  }
};

export interface StrategyStep {
  taskName: string;
  reason: string;
}

export const getTaskStrategy = async (tasks: Task[]): Promise<StrategyStep[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-3-flash-preview";

  const taskList = tasks
    .filter(t => !t.completed)
    .map(t => `${t.name} (${t.category}, 優先級:${t.priority})`)
    .join(', ');

  if (!taskList) return [];

  const prompt = `
    作為 FFXIV 效率大師，分析以下待辦任務並建議一個最佳的完成順序：
    ${taskList}
    
    考慮：隨機任務排隊時間（DPS/坦補）、採集的時間點、以及任務重要性。
    請以 JSON 格式返回一個數組，每個物件包含 'taskName' 和 'reason' (簡短的推薦理由)。
    順序越前面的代表建議先做。
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              taskName: { type: Type.STRING },
              reason: { type: Type.STRING }
            },
            required: ["taskName", "reason"]
          }
        }
      }
    });

    const text = response.text || "[]";
    return JSON.parse(text);
  } catch (error) {
    console.error("Strategy Error:", error);
    return [];
  }
};

export const getOfficialNews = async (): Promise<NewsItem[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  // Using Pro for high-quality search grounding
  const model = "gemini-3-pro-preview";

  const prompt = "請查詢網址 https://www.ffxiv.com.tw/web/ 並列出最近的 5 則官方新聞標題、日期與連結。請以 JSON 格式返回，包含一個數組，每個元素有 title, date, url 屬性。";

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              date: { type: Type.STRING },
              url: { type: Type.STRING }
            },
            required: ["title", "date", "url"]
          }
        }
      }
    });

    const text = response.text || "[]";
    return JSON.parse(text);
  } catch (error) {
    console.error("News Fetch Error:", error);
    return [];
  }
};
