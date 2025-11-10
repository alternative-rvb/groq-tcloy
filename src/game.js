import { question, confirm, select, multilineInput } from "./readline-helper.js";
import { keyWords, MODELS } from "./config.js";

/**
 * Classe principale du jeu
 */
export class Game {
  constructor() {
    this.keyWords = keyWords;
    this.results = {
      keyWordsFound: new Set(),
      keyWordsCount: 0,
    };
    this.groqClient = null; // On va l'importer dynamiquement
  }

  /**
   * Import dynamique du client Groq (pour différer le warning)
   */
  async initGroqClient() {
    if (!this.groqClient) {
      const module = await import('./groqClient.js');
      this.groqClient = module.default;
    }
    return this.groqClient;
  }

  /**
   * Affiche le titre et les instructions du jeu
   */
  displayIntro() {
    console.log("\n" + "=".repeat(60));
    console.log("🎮  JEU DES MOTS-CLÉS AVEC GROQ AI");
    console.log("=".repeat(60));
    console.log("\n📝 Règles du jeu :");
    console.log("   - Écrivez une ou plusieurs phrases");
    console.log("   - Utilisez un maximum de mots-clés de la liste");
    console.log("   - Les mots peuvent être au singulier, pluriel ou conjugués");
    console.log("   - Votre score dépend du nombre de mots-clés utilisés\n");
  }

  /**
   * Affiche les mots-clés à placer
   */
  displayKeyWords() {
    console.log("🎯 Mots-clés à placer dans votre texte :");
    console.log("   " + this.keyWords.join(" • "));
    console.log();
  }

  /**
   * Menu pour choisir le modèle (optionnel)
   */
  async selectModel() {
    const groqClient = await this.initGroqClient();
    
    const modelChoices = Object.keys(MODELS).map(name => ({
      name: `${name} (${MODELS[name]})`,
      value: MODELS[name]
    }));

    const selectedModel = await select('🤖 Choisissez un modèle :', modelChoices);
    groqClient.setModel(selectedModel);
  }

  /**
   * Demande à l'utilisateur d'entrer son texte
   * Supporte le multiligne et l'édition avec les flèches ✅
   * @returns {Promise<string>} - Texte entré par l'utilisateur
   */
  async getUserInput() {
    console.log("✍️  Écrivez votre texte :");
    const userText = await multilineInput('> ');
    return userText.trim();
  }

  /**
   * Analyse le texte avec Groq et retourne l'objet résultat
   * @param {string} userText - Texte à analyser
   * @returns {Promise<Object>} - Objet contenant les résultats de l'analyse
   */
  async analyzeAndDisplay(userText) {
    try {
      console.log("\n⏳ Analyse en cours avec Groq...\n");

      // Import dynamique (le warning apparaît ici, après l'affichage du menu)
      const groqClient = await this.initGroqClient();

      // Appel à Groq pour analyser le texte
      const analysis = await groqClient.analyzeText(userText, this.keyWords);

      // Mise à jour des résultats locaux
      if (analysis.keyWordsFound && Array.isArray(analysis.keyWordsFound)) {
        analysis.keyWordsFound.forEach((word) =>
          this.results.keyWordsFound.add(word)
        );
        this.results.keyWordsCount = this.results.keyWordsFound.size;
      }

      // Affichage des résultats
      this.displayResults(analysis);
      
      // ✅ Retourne l'objet complet
      return {
        analysis,           // Résultat brut de Groq
        results: {          // Résultats formatés
          keyWordsFound: Array.from(this.results.keyWordsFound),
          keyWordsCount: this.results.keyWordsCount
        }
      };
      
    } catch (error) {
      console.error("❌ Erreur lors de l'analyse :", error.message);
      throw error;
    }
  }

  /**
   * Affiche les résultats de l'analyse
   * @param {Object} analysis - Résultats de l'analyse Groq
   */
  displayResults(analysis) {
    console.log("=".repeat(60));
    console.log("📊  RÉSULTATS");
    console.log("=".repeat(60));

    // Mots-clés trouvés
    if (this.results.keyWordsCount > 0) {
      console.log(
        `\n✅ Vous avez utilisé les mots-clés suivants (${this.results.keyWordsCount}/${this.keyWords.length}) :`
      );
      console.log(
        "   " + Array.from(this.results.keyWordsFound).join(", ")
      );
    } else {
      console.log("\n❌ Aucun mot-clé détecté dans votre texte.");
    }

    // Score
    const score = Math.round(
      (this.results.keyWordsCount / this.keyWords.length) * 100
    );
    console.log(`\n🏆 Votre score : ${score}%`);

    // Feedback sur la phrase
    if (analysis.isValidSentence !== undefined) {
      if (analysis.isValidSentence) {
        console.log("✅ Votre texte est bien formulé et compréhensible.");
      } else {
        console.log("⚠️  Votre texte pourrait être amélioré.");
      }
    }

    // Commentaire de Groq
    if (analysis.feedback) {
      console.log(`\n💬 Feedback : ${analysis.feedback}`);
    }

    // Avertissements
    if (analysis.warnings && analysis.warnings.length > 0) {
      console.log("\n⚠️  Avertissements :");
      analysis.warnings.forEach((warning) => {
        console.log(`   - ${warning}`);
      });
    }

    console.log("\n" + "=".repeat(60));
  }

  /**
   * Lance le jeu
   */
  async start() {
    this.displayIntro();

    // Menu de sélection du modèle (optionnel)
    const changeModel = await confirm('Voulez-vous changer de modèle AI ?');
    
    if (changeModel) {
      await this.selectModel();
    }

    this.displayKeyWords();

    // Récupération du texte utilisateur
    const userText = await this.getUserInput();

    if (!userText) {
      console.log("❌ Aucun texte saisi. Au revoir !");
      return;
    }

    // Analyse et récupération de l'objet résultat
    const gameResults = await this.analyzeAndDisplay(userText);

    // Proposer de rejouer
    console.log();
    const playAgain = await confirm('Voulez-vous rejouer ?');
    
    if (playAgain) {
      // Réinitialiser les résultats
      this.results = {
        keyWordsFound: new Set(),
        keyWordsCount: 0,
      };
      await this.start();
    } else {
      console.log("\n👋 Merci d'avoir joué ! À bientôt !\n");
      process.exit(0);
    }
  }
}