# Number Decision App

A minimal React application that implements a secret algorithm to provide decisions based on numeric input.

## Features

- **Clean UI**: Dark mode interface with Ubuntu font
- **Secret Algorithm**: Input a number (1-108) and get a decision
- **Color-coded Results**: 
  - 🟢 Green: "Do It"
  - 🟡 Yellow: "Maybe"
  - 🔴 Red: "Big NO"
- **Strict Validation**: Integer-only input with range checking
- **Mobile Responsive**: Works seamlessly on all device sizes

## Project Structure

```
/app/
├── frontend/                 # React application
│   ├── src/
│   │   ├── hooks/           # Custom React hooks
│   │   │   └── useNumberDecision.js  # Core algorithm logic
│   │   ├── App.js           # Main component
│   │   ├── App.css          # Component styles
│   │   ├── index.js         # Entry point
│   │   └── index.css        # Global styles
│   ├── public/              # Static assets
│   └── package.json         # Dependencies
└── README.md
```

## Setup & Run

```bash
cd /app/frontend
yarn install
yarn start
```

The app will be available at `http://localhost:3000`

## Technology Stack

- **React 19** - UI framework
- **Tailwind CSS** - Styling
- **Custom Hooks** - Logic separation
- **Ubuntu Font** - Typography

## Architecture

- **Logic Layer**: `useNumberDecision` hook handles all algorithm logic
- **Presentation Layer**: `App.js` component stays logic-free
- **Validation**: Strict input validation (integers 1-108 only)
- **No Backend**: Pure frontend application

## Algorithm

The decision algorithm is intentionally kept secret - users only see the result!
