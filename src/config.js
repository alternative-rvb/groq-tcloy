/**
 * Configuration du jeu et des modèles Groq
 */

// Liste des mots-clés à utiliser dans le jeu
export const keyWords = ["Amour", "Bonheur", "Joie", "Paix", "Espoir"];

/**
 * Modèles disponibles sur Groq
 * Changez simplement la valeur de DEFAULT_MODEL pour tester différents modèles
 */
export const MODELS = {
  // Llama 3.3 - Le plus récent et performant (70B paramètres)
  LLAMA_3_3_70B: "llama-3.3-70b-versatile",
  
  // Llama 3.1 - Très performant (70B paramètres)
  LLAMA_3_1_70B: "llama-3.1-70b-versatile",
  
  // Llama 3.1 - Version plus rapide mais moins puissante (8B paramètres)
  LLAMA_3_1_8B: "llama-3.1-8b-instant",
  
  // Mixtral - Modèle de Mistral AI
  MIXTRAL_8X7B: "mixtral-8x7b-32768",
  
  // Gemma - Modèle de Google
  GEMMA_7B: "gemma-7b-it",
};

// Modèle par défaut utilisé (changez cette ligne pour tester un autre modèle)
export const DEFAULT_MODEL = MODELS.LLAMA_3_3_70B;

// Température : contrôle la créativité (0 = déterministe, 1 = créatif)
export const TEMPERATURE = 0.3;

// Nombre maximum de tokens dans la réponse
export const MAX_TOKENS = 1000;