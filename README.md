# 🎮 Retro Arcade Blackjack

A gorgeously styled, responsive, mobile-first **Blackjack** cabinet game built with React 19, Vite, and TailwindCSS v4. Featuring custom retro synth sound effects generated live using the browser's Web Audio API.

---

## ✨ Features

- **📺 Retro Arcade Cabinet UI**: Cyberpunk-themed neubrutalistic design with stark colors, pixel-perfect borders, and responsive aspect-ratio card components.
- **🔊 Live Web Audio API Synth**: Custom retro 8-bit sounds (for dealing, betting, hitting, standing, winning, and losing) synthesized directly in-browser—no external audio assets needed.
- **🎰 Authentic Casino Rules**:
  - **8-Deck Shoe**: Simulates realistic card probabilities, auto-reshuffling when the shoe drops below 40 cards.
  - **Dealer hits on Soft 17**: Classic casino standard.
  - **Natural Blackjack Pays 3:2**: For classic payouts.
  - **Double Down & Insurance**: Supports advanced moves with full payout math.
- **💵 Interactive Bet Placement**: Click/tap to stack chips ($5, $10, $50, $100) onto the betting ring. Includes "All In" and "Clear" shortcuts.
- **📊 Real-time Stats & Guides**: Built-in modals for tracking game stats (wins, losses, pushes, blackjacks) and viewing active table rules.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Sound System**: Native Web Audio API

---

## 🚀 Getting Started

Follow these steps to run the game locally:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (version 18+ recommended).

### 2. Installation
Clone the repository and install the dependencies:
```bash
# Install package dependencies
npm install
```

### 3. Running Locally
Run the development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to start playing!

### 4. Build for Production
To bundle the project for optimal production performance:
```bash
npm run build
```
The output files will be generated in the `dist` directory.

---

## 🎮 Game Rules & Controls

- **Hit**: Request another card to get closer to 21.
- **Stand**: Hold your current hand and pass play to the dealer.
- **Double**: Double your active bet, draw exactly one more card, and stand.
- **Insurance**: Offered when the dealer's face-up card is an Ace. Protects against a dealer natural Blackjack.
- **Reset Bankroll**: If you go bust (run out of money), you can reset your bankroll back to $1,000 at any time.

---

Enjoy the game, and good luck at the table! 🃏
