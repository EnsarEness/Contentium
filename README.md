# <img src="https://img.shields.io/badge/Contentium-AI%20Content%20Platform-3b82f6?style=for-the-badge&logo=openai&logoColor=white" />

> **AI-powered social media content generation, token-gated on the Monad blockchain.**

---

## ✨ Overview

**Contentium** is a Web3-native social media content manager that lets brands generate high-quality, platform-specific posts and visuals using the power of **GPT-4 Turbo** and **DALL-E 3** — all behind a **token-gated paywall** using CTM (Contentium Token) on the **Monad Testnet**.

Users can connect their MetaMask wallet, purchase CTM tokens, and generate branded content that learns from their feedback over time via a **Like / Dislike feedback loop**.

---

## 🚀 Features

### 🎨 AI Content Generation
- Generates platform-specific social media posts (X, Instagram, LinkedIn, Facebook)
- Paired with AI-generated visuals via DALL-E 3
- Tailored to brand name, sector, tone, and topic

### 🔗 Blockchain Token Gate
- Built on **Monad Testnet** (EVM-compatible, fast finality)
- Users purchase **CTM** tokens with MON (1 MON = 10 CTM)
- Each content generation costs **5 CTM**, burned on-chain via smart contract
- MetaMask integration with automatic chain switch

### 🧠 Smart Feedback Loop
- **❤️ Like** — Mark content you love; the AI picks up on its style, tone, and format for future generations
- **💔 Dislike** — Mark content you dislike and explain *why* (e.g., "too formal", "bad emoji use"); the AI actively avoids those mistakes next time
- **Persistent History** — All generated content is saved locally for easy recall

### 🔒 Private Brand Profiles
- `private_brands.json` (gitignored) lets you define custom tone & style rules for specific brands
- The AI automatically applies those rules silently when the brand name matches

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15+, React, Vanilla CSS |
| AI | OpenAI GPT-4 Turbo, DALL-E 3 |
| Blockchain | Solidity, Monad Testnet (EVM) |
| Wallet | MetaMask via ethers.js |
| Storage | localStorage (history) |

---

## ⚡ Getting Started

### Prerequisites
- Node.js 18+
- MetaMask browser extension
- OpenAI API key

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/social-ai.git
cd social-ai
npm install
```

### 2. Configure Environment

Create a `.env.local` file:

```env
OPENAI_API_KEY=sk-...
```

### 3. Run

```bash
npm run dev
```

App will be live at `http://localhost:3000`

---

## 🔐 Smart Contract

The **Contentium Token (CTM)** contract is deployed on Monad Testnet.

| Detail | Value |
|---|---|
| Token Name | Contentium Token |
| Symbol | CTM |
| Network | Monad Testnet |
| Contract Address | `0x38951B950a21d1F67De57f43b366875C16aA78C5` |
| Buy Rate | 1 MON = 10 CTM |
| Generation Cost | 5 CTM per generation |

---

## 🗂️ Project Structure

```
social-ai/
├── app/
│   ├── page.tsx              # Main UI & generation flow
│   ├── api/
│   │   └── generate/
│   │       └── route.ts      # AI generation endpoint
│   └── lib/
│       └── contract.ts       # Smart contract config
├── private_brands.json       # 🔒 Private brand profiles (gitignored)
├── .env.local                # 🔒 API keys (gitignored)
└── README.md
```

---

## 💡 How the Feedback Loop Works

```mermaid
graph LR
    A[User Generates Content] --> B{User Feedback}
    B -- ❤️ Like --> C[AI learns style & tone]
    B -- 💔 Dislike + Reason --> D[AI avoids that style]
    C --> E[Next Generation]
    D --> E
    E --> A
```

The feedback is injected into the AI's system prompt dynamically — no fine-tuning required.

---

## 📸 Screenshots

> Connect wallet → Generate → Like/Dislike → Get smarter content

---

## 📜 License

MIT — feel free to fork and build on it.

---

<p align="center">Built with ❤️ on Monad</p>
