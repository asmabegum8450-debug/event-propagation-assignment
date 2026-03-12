# Event Propagation Assignment

This project demonstrates event bubbling in React and how to stop it using `event.stopPropagation()`.

## How to run
npm install
npm run dev

## Features
- Outer container with click handler
- Inner button with click handler
- Inner button uses `stopPropagation()` so the outer handler does not fire
