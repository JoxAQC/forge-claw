# 🛠️ Forge Claw | Autonomous MVP Factory

An AI-powered multi-agent orchestrator designed to automate the entire software validation and development lifecycle. It transforms a natural language directive into a functional, data-backed digital product deployed to production in seconds.

## 🚀 About the Project

Forge Claw acts as a "startup factory," eliminating technical friction and reducing time-to-market to zero. It leverages an advanced Large Language Model (Groq / Llama 3) to unify market research, product design, and software engineering into a single, autonomous conversational workflow.

### 🧠 Multi-Agent Architecture

The system operates through a pipeline of three cognitive nodes:

1. **🕵️‍♂️ Scout Agent (Market Intelligence):** Executes a deep dive into the ecosystem. Identifies real operational pain points, analyzes local competitors, and defines a clear technical differentiator before writing a single line of code.
2. **📊 Architect Agent (Product Strategy):** Structures the business logic. Designs the SaaS solution architecture, defines core functional modules, and establishes a data-driven, conversion-focused value proposition.
3. **🏗️ Engineer Agent (UI/UX & Deployment):** Synthesizes the prior research to generate high-fidelity frontend code. Applies minimalist design methodologies (Tailwind CSS + DaisyUI) and executes continuous deployment (CI/CD) directly to the web via Vercel.

## 💻 Tech Stack

* **LLM Engine:** Groq SDK (Llama 3 70B for ultra-fast reasoning).
* **Runtime Environment:** Node.js.
* **Generated Frontend:** HTML5, Tailwind CSS, DaisyUI, Lucide Icons.
* **Deployment (CI/CD):** Vercel CLI.
* **Orchestration & Environment:** Maritime.sh / Telegram Bot API.

## ⚙️ Installation and Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
   cd forge
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root of the project and add your credentials:
   ```env
   GROQ_API_KEY=your_groq_api_key
   VERCEL_TOKEN=your_personal_vercel_token
   ```

## 🎯 Quick Start

To activate the factory, run the orchestrator passing the problem or market opportunity as an argument:

```bash
node orchestrator.js "Last-mile logistics network for plastic recycling in Lima"
```

### Execution Results:
- Generates `research.md` containing the local market analysis.
- Generates `report.md` detailing the product strategy and architecture.
- Automatically deploys a functional Landing Page/Dashboard to a live, public Vercel URL.

---
*Developed as a proof of concept for autonomous, validated software creation.*
