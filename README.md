# TypeMastery - Adaptive Typing Tutor

A high-performance, minimalist typing tutor that uses data-driven progression to ensure users never outpace their own muscle memory. Built with Next.js, Tailwind CSS, and Zustand.

## 🚀 Features

-   **Adaptive Logic Engine (APM):** Keys are unlocked only when mastery is confirmed (Speed, Accuracy, Consistency).
-   **Weighted Word Generation:** Generates text where 70% of characters come from the newest key and 30% from the legacy pool.
-   **Real-time Analytics:** WPM, Accuracy, and Error tracking per keystroke.
-   **Smart Progression:**
    -   **Mastery Check:** Requires 3-session average > Target WPM & > 96% Accuracy.
    -   **Legacy Stability:** Ensures old keys don't regress.
    -   **Regression Loop:** Forces review if legacy speed drops.
-   **Modes:**
    -   **Dictionary:** Real words filtered by available keys.
    -   **Drill:** Pseudo-words for raw muscle memory (e.g., `fjf jff`).
    -   **Hybrid:** 70% Real Words / 30% Drills.
-   **Visual Feedback:**
    -   **Virtual Keyboard:** Color-coded keys (Locked, Learning, Mastered, Error).
    -   **Ghost Cursor:** Visual pacer moving at target speed.
    -   **Heatmap:** Tracks "cold" (slow) vs "hot" (fast) keys.
-   **Dashboard:** Detailed charts and history using Recharts.

## 🛠 Tech Stack

-   **Framework:** Next.js 15 (App Router)
-   **Styling:** Tailwind CSS + Framer Motion
-   **State Management:** Zustand (with Persistence)
-   **Charts:** Recharts
-   **Icons:** Lucide React
-   **Audio:** Native Web Audio API (via custom hook)

## 📂 Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── page.tsx         # Main typing interface
│   ├── profile/         # Dashboard & Analytics
│   └── help/            # Educational content
├── components/          # Reusable UI components
│   ├── TypingArea.tsx   # Core engine (input, rendering, stats)
│   ├── VirtualKeyboard.tsx # Visual keyboard overlay
│   ├── Header.tsx       # Navigation & Live Stats
│   └── SettingsModal.tsx # Configuration modal
├── hooks/               # Custom React hooks
│   └── useSound.ts      # Audio feedback logic
├── lib/                 # Business logic & Utilities
│   ├── curriculum.ts    # Level definitions (Phases 1-5)
│   ├── dictionary.ts    # Word list
│   ├── wordGenerator.ts # Weighted generation algorithms
│   └── progression.ts   # Mastery & Regression logic
├── store/               # State Management
│   └── useTypingStore.ts # Global user state (Zustand)
└── types/               # TypeScript definitions
```

## 🧠 Core Logic

### The Mastery Condition
A new level is unlocked only if:
1.  **Current Speed:** Average WPM on the new key (over last 3 sessions) $\ge$ Target WPM.
2.  **Accuracy:** Average Accuracy $\ge$ 96%.
3.  **Legacy Stability:** Rolling average speed of all previously learned keys remains $\ge$ Target WPM.

### Word Generation
-   **Dictionary Mode:** Filters a 500+ word dictionary for words containing *only* unlocked keys.
-   **Drill Mode:** Generates pronounceable pseudo-words using a bigram-like approach, heavily weighted towards the "Learning" keys.

## 🏃‍♂️ Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Run development server:**
    ```bash
    npm run dev
    ```

3.  **Build for production:**
    ```bash
    npm run build
    npm start
    ```

## 🎨 Customization

-   **Themes:** Toggle Light/Dark mode in Settings.
-   **Sound:** Enable/Disable mechanical click sounds.
-   **Ghost Cursor:** Toggle the visual pacer to challenge your speed.

## 🤝 Contribution

Feel free to fork and improve! The core logic is modularized in `src/lib/`, making it easy to tweak the progression algorithm or add new languages.
