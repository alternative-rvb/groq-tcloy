# 🎮 Groq-tcloy - Jeu de Mots-Clés avec IA

Projet d'entraînement Node.js ES6 utilisant l'API Groq (Llama) pour analyser des phrases contenant des mots-clés.

## 📋 Description

Ce jeu propose à l'utilisateur d'écrire des phrases en y intégrant un maximum de mots-clés prédéfinis. L'IA Groq analyse ensuite le texte pour :
- Détecter les mots-clés présents (singulier, pluriel, conjugaisons)
- Vérifier la cohérence des phrases
- Attribuer un score
- Fournir un feedback

## 🚀 Installation

### Prérequis
- Node.js v18 ou supérieur
- Une clé API Groq (obtenir sur [console.groq.com](https://console.groq.com))

### Étapes

1. **Cloner ou télécharger le projet**

```bash
git clone <url-du-repo>
cd groq-tcloy
```

2. **Installer les dépendances**
```bash
   npm install
```

3. **Configurer la clé API**
   
   Créez un fichier `.env` à la racine :
```env
   GROQ_API_KEY=votre_clé_api_groq
```

## 🎯 Utilisation

### Lancer le jeu
```bash
npm start
```

### Mode développement (avec rechargement automatique)
```bash
npm run dev
```

## 🤖 Changer de modèle IA

Pour tester différents modèles, vous avez deux options :

### Option 1 : Menu interactif
Au démarrage, répondez "Y" à la question de changement de modèle.

### Option 2 : Modifier la configuration
Éditez le fichier `src/config.js` et changez la ligne :
```javascript
export const DEFAULT_MODEL = MODELS.LLAMA_3_3_70B;
```

Modèles disponibles :
- `LLAMA_3_3_70B` - Le plus performant (par défaut)
- `LLAMA_3_1_70B` - Très performant
- `LLAMA_3_1_8B` - Plus rapide, moins puissant
- `MIXTRAL_8X7B` - Modèle Mistral AI
- `GEMMA_7B` - Modèle Google

## 📁 Structure du projet
```
groq-tcloy/
├── .env                  # Clé API (à créer)
├── .gitignore
├── package.json
├── README.md
└── src/
    ├── index.js          # Point d'entrée
    ├── config.js         # Configuration (mots-clés, modèles)
    ├── groqClient.js     # Client API Groq
    ├── game.js           # Logique du jeu
    └── readline-helper.js # Utilitaire pour les interactions utilisateur
```

## 🎨 Personnalisation

### Modifier les mots-clés
Éditez `src/config.js` :
```javascript
export const keyWords = ["Amour", "Bonheur", "Joie", "Paix", "Espoir"];
```

### Ajuster les paramètres IA
Dans `src/config.js` :
```javascript
export const TEMPERATURE = 0.3;  // Créativité (0-1)
export const MAX_TOKENS = 1000;  // Longueur max de réponse
```

## 📦 Dépendances

- `groq-sdk` - SDK officiel Groq
- `dotenv` - Gestion des variables d'environnement
- `node:readline` - Module natif Node.js pour les interactions utilisateur (aucune dépendance externe requise)

## 📝 Licence

ISC

## 👤 Auteur

Projet d'entraînement pour tester l'API Groq