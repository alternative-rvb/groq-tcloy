/**
 * Point d'entrée de l'application
 * Lance le jeu de mots-clés avec Groq
 */

import { Game } from "./game.js";

// Fonction principale
async function main() {
  try {
    const game = new Game();
    await game.start();
  } catch (error) {
    console.error("💥 Erreur fatale :", error.message);
    process.exit(1);
  }
}

// Lancement de l'application
main();