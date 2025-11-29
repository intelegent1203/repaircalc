import { GoogleGenAI, Type } from "@google/genai";
import { CalculationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const calculateConstructionCost = async (
  area: number,
  type: string,
  quality: string
): Promise<CalculationResult> => {
  const prompt = `
    Quyidagi ma'lumotlar asosida O'zbekistonda uy qurilishi yoki ta'mirlash uchun xarajatlar va kerakli materiallar miqdorini hisoblab ber:
    - Maydon: ${area} kvadrat metr
    - Ish turi: ${type}
    - Sifat darajasi: ${quality}

    Iltimos, ikkita narsani aniq hisoblab ber:
    1. Moliyaviy xarajatlar (Materiallar puli, Usta haqi, Jami).
    2. ANIQ MATERIAL MIQDORLARI: Ushbu kvadrat metr uchun qancha material ketadi? (Masalan: G'isht soni, Sement qop soni, Qum tonnasi, Bo'yoq litri va h.k). O'zbekiston qurilish normalariga asoslan.

    Javobni JSON formatida qaytar.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalCost: { type: Type.NUMBER, description: "Umumiy xarajat (so'mda)" },
            materialsCost: { type: Type.NUMBER, description: "Materiallar uchun pul miqdori" },
            laborCost: { type: Type.NUMBER, description: "Ustalar xizmat haqi" },
            currency: { type: Type.STRING, description: "Valyuta (UZS)" },
            advice: { type: Type.STRING, description: "Qurilish bo'yicha qisqa maslahat" },
            breakdown: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  item: { type: Type.STRING, description: "Xarajat nomi" },
                  cost: { type: Type.NUMBER, description: "Narxi" },
                },
              },
            },
            materialList: {
              type: Type.ARRAY,
              description: "Kerakli materiallarning aniq miqdorlari ro'yxati",
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Material nomi (Masalan: G'isht, Sement)" },
                  amount: { type: Type.NUMBER, description: "Miqdori" },
                  unit: { type: Type.STRING, description: "O'lchov birligi (dona, qop, kg, m3)" },
                }
              }
            }
          },
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    return JSON.parse(text) as CalculationResult;
  } catch (error) {
    console.error("Gemini calculation error:", error);
    
    // Fallback logic for offline mode or error
    // Simple rough estimation logic
    const baseRate = type.includes('Yangi') ? 4000000 : 1500000;
    const total = area * baseRate;
    
    return {
      totalCost: total,
      materialsCost: total * 0.6,
      laborCost: total * 0.4,
      currency: "UZS",
      advice: "Tarmoqda xatolik yuz berdi. Bu taxminiy oflayn hisob-kitob. Aniq hisob uchun internetni tekshiring.",
      breakdown: [
        { item: "Asosiy materiallar", cost: total * 0.4 },
        { item: "Yordamchi materiallar", cost: total * 0.2 },
        { item: "Usta xizmati", cost: total * 0.4 },
      ],
      materialList: [
        { name: "Sement (M-400)", amount: Math.ceil(area * 0.8), unit: "qop" },
        { name: "Pishgan g'isht", amount: Math.ceil(area * 55), unit: "dona" },
        { name: "Qum", amount: Number((area * 0.15).toFixed(1)), unit: "tonna" },
        { name: "Shag'al", amount: Number((area * 0.1).toFixed(1)), unit: "tonna" },
        { name: "Armatura", amount: Math.ceil(area * 3.5), unit: "metr" },
      ]
    };
  }
};
