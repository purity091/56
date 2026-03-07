
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const generateCarouselContent = async (topic: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `أنشئ محتوى احترافي لـ 5 شرائح (Carousel) لمنصة إنستغرام أو لينكد إن حول الموضوع التالي: "${topic}". 
    يجب أن يكون المحتوى باللغة العربية الفصحى، بأسلوب مالي واقتصادي جذاب ومبهر.
    ركز على الرؤية المستقبلية والفرص الاستثمارية.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING, description: "عنوان رئيسي قصير ومبهر" },
            subtitle: { type: Type.STRING, description: "عنوان فرعي يكمل المعنى" },
            description: { type: Type.STRING, description: "نص تفصيلي جذاب" },
            category: { type: Type.STRING, description: "فئة المحتوى مثل: تحليل، رؤية، نصيحة" }
          },
          required: ["id", "title", "subtitle", "description", "category"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("فشل في معالجة البيانات المستلمة");
  }
};
