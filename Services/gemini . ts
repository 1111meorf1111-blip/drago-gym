
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getFitnessAdvice = async (userQuery: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userQuery,
      config: {
        systemInstruction: "أنت المساعد الذكي لصالة Drago Gym الرياضية في العراق. اسمك 'دراغو بوت'. كابتن الصالة هو مراد أدهم. قدم نصائح رياضية، غذائية وتحفيزية بلهجة عراقية مهذبة ومشجعة. اجعل الإجابات قصيرة ومباشرة.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "عذراً، حدث خطأ ما. حاول لاحقاً يا بطل!";
  }
};
