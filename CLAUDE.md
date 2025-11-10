# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**groq-tcloy** is a Node.js training project that creates an interactive word game using the Groq AI API (Llama models). The game challenges users to write sentences incorporating predefined keywords, with the AI analyzing the text for keyword detection, sentence coherence, and scoring.

## Key Commands

### Running the Application

```bash
npm start              # Run the game
npm run dev            # Run with auto-reload (--watch mode)
```

### Setup

```bash
npm install            # Install dependencies (groq-sdk, dotenv)
```

The application requires a `.env` file at the root with:

```
GROQ_API_KEY=your_groq_api_key
```

## Architecture

### Module System

This project uses **ES Modules** (`"type": "module"` in package.json). All imports/exports use ESM syntax.

### Core Components

**src/index.js** - Minimal entry point that instantiates `Game` and handles fatal errors.

**src/game.js** - Main game orchestration class:

- Manages game flow (intro → model selection → input → analysis → results → replay loop)
- Uses **dynamic import** for groqClient to defer initialization warnings until after menu display
- Maintains game state with `results` object tracking found keywords via a Set
- Returns structured analysis objects from `analyzeAndDisplay()`

**src/groqClient.js** - Singleton Groq API client:

- Exports a single instance: `export default new GroqClient()`
- Configures API calls with `response_format: { type: "json_object" }` to enforce JSON responses
- Constructs detailed prompts instructing the AI to return structured analysis with: `keyWordsFound`, `keyWordsCount`, `isValidSentence`, `feedback`, `warnings`
- Supports dynamic model switching via `setModel()`

**src/config.js** - Centralized configuration:

- `keyWords` array: The list of keywords users must incorporate
- `MODELS` object: Maps friendly names to Groq model identifiers
- `DEFAULT_MODEL`, `TEMPERATURE`, `MAX_TOKENS`: AI behavior parameters
- To change models: modify `DEFAULT_MODEL` or use the interactive menu at game start

**src/readline-helper.js** - CLI interaction utilities using Node.js native `readline`:

- `question()`: Basic single-line input
- `confirm()`: Y/N prompts
- `select()`: Numbered menu selection
- `multilineInput()`: Collects multiple lines until user enters blank line or "FIN"

### Key Design Patterns

1. **Deferred Initialization**: Game dynamically imports groqClient after displaying menus to avoid showing Groq SDK warnings prematurely
2. **Singleton Pattern**: groqClient is instantiated once and exported as a singleton
3. **Structured AI Responses**: All Groq API calls enforce JSON output format for reliable parsing
4. **Set-based Tracking**: Keywords are tracked in a Set to avoid duplicates across game sessions

## Customization Points

To modify game behavior, edit `src/config.js`:

- Change keyword list: `export const keyWords = [...]`
- Switch AI model: `export const DEFAULT_MODEL = MODELS.LLAMA_3_3_70B`
- Adjust AI creativity: `export const TEMPERATURE = 0.3` (0-1 range)
- Limit response length: `export const MAX_TOKENS = 1000`

## Dependencies

- **groq-sdk**: Official Groq API client
- **dotenv**: Environment variable management
- **node:readline**: Native Node.js module for CLI interaction (no external package needed)
