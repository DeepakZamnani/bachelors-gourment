import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Recipe, Equipment } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recipeSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { 
      type: Type.STRING, 
      description: "A simple, common Indian dish name (e.g., 'Masala Bread Upma', 'Egg Bhurji'). Avoid complex foreign terms." 
    },
    description: { type: Type.STRING, description: "A concise professional description of the dish." },
    ingredients: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "List of ingredients. Use standard Indian terminology where applicable." 
    },
    equipmentNeeded: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of equipment required."
    },
    prepTime: { type: Type.STRING, description: "Preparation time (e.g., '10 mins')." },
    cookTime: { type: Type.STRING, description: "Cooking time (e.g., '15 mins')." },
    difficulty: { type: Type.STRING, description: "Difficulty level (Easy, Medium, Hard)." },
    steps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Step-by-step instructions. Clear, numbered, and precise."
    },
    chefNotes: { type: Type.STRING, description: "Practical tips for better taste or presentation." }
  },
  required: ["title", "ingredients", "steps", "equipmentNeeded", "prepTime", "cookTime"],
};

export const generateRecipeFromImage = async (
  imageBase64: string,
  availableEquipment: Equipment[]
): Promise<Recipe> => {
  try {
    const equipmentList = availableEquipment.join(", ");
    
    // Updated prompt for Indian Bachelor context
    const prompt = `
      You are a practical professional chef helping Indian students and bachelors cooking in hostels or small apartments.
      
      Analyze the image to identify ingredients. 
      
      Constraint Checklist & Confidence Score:
      1. Identify visible ingredients.
      2. Assume basic Indian staples are available (Salt, Oil/Butter, Water, Chilli Powder, Turmeric, Maggi Masala).
      3. Equipment available: [${equipmentList}]. strictly adhere to this.
      
      Task:
      Generate one practical, delicious recipe using the identified ingredients.
      
      Guidelines:
      - **Name**: Use common, easy-to-understand names used in India (e.g., "Masala Bread", "Egg Curry", "Vegetable Pulao"). Do not use fancy French/European names.
      - **Style**: Indian style or popular Indian-Chinese/Indian-fusion.
      - **Practicality**: The recipe must work on the specific equipment. (e.g., If 'Electric Kettle', only boil/steam based recipes. No frying in a kettle).
      - **Tone**: Professional, direct, instruction-focused. No jokes or slang.
      - **Creativity**: If ingredients are weird (e.g., Ketchup + Bread + Bhujia), make a decent snack (e.g., "Sev Puri Style Sandwich").
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: imageBase64
            }
          },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: recipeSchema,
        systemInstruction: "You are a professional chef. Output structured JSON. Keep descriptions concise and practical."
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(text) as Recipe;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate recipe. Please try again with a clearer image.");
  }
};