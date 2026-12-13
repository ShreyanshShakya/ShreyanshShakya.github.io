# Shreyansh Shakya — Portfolio

Personal portfolio for AI/ML engineering opportunities, featuring evidence-backed project case studies, research, and professional information.

## Featured projects

1. **AgentForge** — local-first multi-agent software-engineering system with code generation, validation, bounded repair, caching, and semantic project memory.
2. **Brain Tumor Segmentation** — BraTS 2020 experiments comparing 3D U-Net-based architectures.
3. **Speech Emotion Recognition** — RAVDESS-based lightweight CNN research, published and indexed on IEEE Xplore.
4. **Distributed ML Training Framework** — PyTorch DDP orchestration with gRPC manager/node coordination, SQLite state, scheduling, and telemetry.
5. **GridLock** — traffic-demand prediction with gradient-boosting models and road-type-aware blending.
6. **RealtyAI** — real-estate retrieval-augmented assistant using embeddings, ChromaDB, hybrid retrieval, OpenRouter, and Streamlit.

Additional case studies cover Aster and city-level weather forecasting.

## Tech stack

- Next.js, React, TypeScript, Tailwind CSS
- Python, PyTorch, TensorFlow, scikit-learn
- XGBoost, CatBoost, LightGBM
- Ollama, OpenRouter, ChromaDB, embeddings
- FastAPI, Docker, Gradio, Streamlit, SQLite, gRPC

## Local development

Requirements: Node.js and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000 in your browser.

## Production verification

```bash
npm run lint
npm run build
```

The project is configured for static export. GitHub Pages deployment is defined in `.github/workflows/deploy.yml`.
