import * as readline from 'node:readline';

/**
 * Helper pour lire les entrées utilisateur avec support complet du clavier
 */

/**
 * Pose une question et attend la réponse
 * @param {string} questionText - Question à poser
 * @returns {Promise<string>} - Réponse de l'utilisateur
 */
export function question(questionText) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(questionText, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

/**
 * Pose une question Oui/Non
 * @param {string} questionText - Question à poser
 * @returns {Promise<boolean>} - true si oui, false si non
 */
export async function confirm(questionText) {
  const answer = await question(`${questionText} (o/n) : `);
  return answer.toLowerCase().startsWith('o') || answer.toLowerCase().startsWith('y');
}

/**
 * Affiche un menu de choix et retourne la sélection
 * @param {string} message - Message à afficher
 * @param {Array} choices - Liste des choix [{name, value}]
 * @returns {Promise<any>} - Valeur du choix sélectionné
 */
export async function select(message, choices) {
  console.log(`\n${message}`);
  choices.forEach((choice, index) => {
    console.log(`   ${index + 1}. ${choice.name}`);
  });

  while (true) {
    const answer = await question('\nVotre choix (numéro) : ');
    const index = parseInt(answer) - 1;

    if (index >= 0 && index < choices.length) {
      return choices[index].value;
    }
    console.log('⚠️  Choix invalide, réessayez.');
  }
}

/**
 * Lit plusieurs lignes jusqu'à ce que l'utilisateur tape "FIN" ou une ligne vide
 * @param {string} prompt - Texte à afficher avant chaque ligne
 * @returns {Promise<string>} - Texte multiligne concaténé
 */
export async function multilineInput(prompt = '> ') {
  const lines = [];
  let lineNumber = 1;

  console.log("   (Tapez une ligne vide ou 'FIN' pour terminer)\n");

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    const askLine = () => {
      rl.question(`${lineNumber}${prompt}`, (line) => {
        // Si ligne vide ou "FIN", on termine
        if (line.trim() === '' || line.trim().toUpperCase() === 'FIN') {
          rl.close();
          resolve(lines.join(' ').trim());
          return;
        }

        // Sinon on ajoute la ligne
        lines.push(line);
        lineNumber++;
        askLine(); // Demande la ligne suivante
      });
    };

    askLine();
  });
}