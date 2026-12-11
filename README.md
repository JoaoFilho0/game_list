# Minha Game List

An app to organize the games I own: add each game with a personal score and its platform, mark the ones I've already finished, and delete the ones I no longer want on the list.

Project for N2 of Programação Web II (Web Programming II).

## What the app does

- **Home:** shows every registered game as a card, with its name, score, platform and status (finished or not).
- **Cadastro (Register):** a form to add a game (name, score, platform and whether it's finished), plus the list of games with the **Já Zerei** / **Desmarcar** (mark/unmark as finished) and **Excluir** (delete) buttons.
- **Sobre (About):** a page that presents the project.
- **404 page:** shown when the address doesn't exist.

The data lives in a local API built with json-server (the `db.json` file). If the API is off, the app shows the message *"A API não respondeu. O json-server está ligado?"* ("The API didn't respond. Is json-server running?").

Platforms available in the form: PC, PlayStation, Xbox, Nintendo Switch and Mobile.

## Tech stack

- [React](https://react.dev) + [Vite](https://vite.dev), with HMR and ESLint rules from the official template
- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react)
- [React Router](https://reactrouter.com) for navigation between pages
- [json-server](https://github.com/typicode/json-server) as the local API

## Project structure

```
src/
├── components/   Navbar and GameCard
├── pages/        Home, Cadastro, Sobre and NotFound
├── services/     service that talks to the API (list, create, update and delete)
├── App.jsx
└── main.jsx
db.json           API data (the games)
```

## Team members

- João de Deus Filho
- Edigleyson Felipe
- Luis Felipe de Freitas Gomes

## How to run

You need two terminals open in the project folder:

1. `npm install` (first time only)
2. Terminal 1: `npm run dev` (the app)
3. Terminal 2: `npx json-server db.json` (the API, at `http://localhost:3000/jogos`)

Then open the address shown in Terminal 1 (usually `http://localhost:5173`).

## How to install the app

1. Run `npm run build` and then `npm run preview`
2. Open the address and click the install icon in the address bar
