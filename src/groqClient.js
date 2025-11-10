import Groq from "groq-sdk";
import dotenv from "dotenv";
import { DEFAULT_MODEL, TEMPERATURE, MAX_TOKENS } from "./config.js";

// Charge les variables d'environnement depuis le fichier .env
dotenv.config();

/**
 * Client Groq pour interagir avec l'API
 */
class GroqClient {
  constructor() {
    // Initialise le client avec la clé API
    this.client = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
    this.model = DEFAULT_MODEL;
  }

  /**
   * Permet de changer de modèle dynamiquement
   * @param {string} model - Nom du modèle à utiliser
   */
  setModel(model) {
    this.model = model;
    console.log(`🔄 Modèle changé vers : ${model}`);
  }

  /**
   * Analyse le texte utilisateur pour trouver les mots-clés
   * @param {string} userText - Texte entré par l'utilisateur
   * @param {Array<string>} keyWords - Liste des mots-clés à rechercher
   * @returns {Promise<Object>} - Résultat de l'analyse au format JSON
   */
  async analyzeText(userText, keyWords) {
    try {
      // Construction du prompt pour Groq
      const prompt = `Tu es un analyseur de texte. Analyse le texte suivant et détermine quels mots-clés de la liste sont présents.

LISTE DES MOTS-CLÉS À RECHERCHER :
${keyWords.map((kw, i) => `${i + 1}. ${kw}`).join("\n")}

TEXTE À ANALYSER :
"${userText}"

INSTRUCTIONS :
1. Trouve tous les mots-clés présents dans le texte (accepte singulier, pluriel, conjugaisons)
2. Vérifie si le texte forme des phrases compréhensibles
3. Compte le nombre de mots-clés trouvés

IMPORTANT : Réponds UNIQUEMENT avec un objet JSON valide suivant ce format exact :
{
  "keyWordsFound": ["mot1", "mot2"],
  "keyWordsCount": 2,
  "isValidSentence": true,
  "feedback": "Commentaire sur la qualité de la phrase",
  "warnings": ["Attention : le mot 'X' pourrait être mieux utilisé"]
}

Ne rajoute AUCUN texte avant ou après le JSON.`;

      // Appel à l'API Groq
      const completion = await this.client.chat.completions.create({
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        model: this.model,
        temperature: TEMPERATURE,
        max_tokens: MAX_TOKENS,
        // Force une réponse au format JSON
        response_format: { type: "json_object" },
      });

      // Extraction et parsing de la réponse JSON
      const responseText = completion.choices[0]?.message?.content || "{}";
      const result = JSON.parse(responseText);

      return result;
    } catch (error) {
      console.error("❌ Erreur lors de l'analyse :", error.message);
      throw error;
    }
  }
}

// Export d'une instance unique du client
export default new GroqClient();