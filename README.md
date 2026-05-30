# Grocery Bud - LocalTasker

A todo/grocery list app built with ReactJS for the Geekster HW8 assignment.

## What it does

- Type an item and click "Add Item" (or press Enter) to add it to the list
- Click on any item to mark it as completed (strikethrough)
- Click "Delete" to remove a single item
- "Clear Completed" button appears when there are completed items — removes them all
- All tasks saved in localStorage, so they stay after refresh

## Project structure

```
src/
├── components/
│   ├── TaskItem.jsx     ← single task row with toggle and delete
│   └── TaskItem.css
├── App.jsx              ← all state and localStorage logic
├── App.css
└── index.js
```

## How it works

- `useState` manages the tasks array and input field
- `useEffect` loads from localStorage on first render
- `useEffect` saves to localStorage every time tasks change
- Clicking a task toggles its `completed` boolean
- "Clear Completed" filters out tasks where `completed === true`

## Getting started

```bash
npm install
npm start
```

## Deploy

Update `homepage` in `package.json` with your GitHub username, then:

```bash
npm run deploy
```
