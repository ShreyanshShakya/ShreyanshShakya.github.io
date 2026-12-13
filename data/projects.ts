export const featuredProjects = [
  {
    id: "agentforge",
    title: "AgentForge — Multi-Agent Software Engineering Assistant",
    description:
      "A local-first multi-agent software-engineering system that plans projects, generates files, validates Python code, repairs failures, and retains project context using Ollama-hosted models.",
    tags: ["Python", "Ollama", "Multi-Agent Systems", "Vector Embeddings", "Docker", "Pytest", "Caching"],
    link: "/projects/agentforge",
    problem:
      "Software engineering tasks require coordinated analysis, design, implementation, validation, and repair, with project context retained across tasks.",
    architecture:
      "User request → Analyst / Architect / Critic / Planner / Consensus → File / Polyglot Planner → Coder → syntax, import and pytest validation → bounded Fixer repair loop → project output. Cross-cutting services include MD5 response caching, persistent repair history, semantic project memory with embeddings, and local Ollama inference.",
    challenges: [
      "Separated requirements analysis, architecture, critique, planning, consensus, file planning, coding, and validation responsibilities",
      "Implemented syntax/compilation, import, and pytest checks with a bounded Fixer repair loop",
      "Added MD5 agent-response caching and persistent per-file repair history",
      "Implemented semantic project memory with vector embeddings for context retrieval",
    ],
    benchmarks:
      "The README documents a local-first generation workflow. Python files receive syntax, import, and pytest checks; dependency installation, runtime startup, and API probes are opt-in integration checks. The optional team-memory server is unauthenticated by default and should remain local until configured. No productivity or code-quality gain is claimed.",
    lessons: [
      "Explicit agent responsibilities make multi-step workflows easier to inspect",
      "Critique and planning stages can expose gaps before implementation",
      "Local inference introduces practical model-size and hardware constraints",
    ],
    github: "https://github.com/ShreyanshShakya/agentforge",
    demo: "",
    relatedProjects: ["distributed-ml-training", "ai-research-orchestrator"],
  },
  {
    id: "brain-mri-segmentation",
    title: "Brain Tumor Segmentation",
    description:
      "Investigated 3D deep-learning architectures for brain tumor segmentation using multimodal MRI data from the BraTS dataset.",
    tags: ["Python", "PyTorch", "3D U-Net", "Attention U-Net", "EfficientNet", "BraTS 2020"],
    link: "/projects/brain-mri-segmentation",
    problem:
      "Volumetric tumor segmentation requires models to identify relevant structures across three-dimensional MRI scans while managing substantial memory demands.",
    architecture:
      "MRI preprocessing → volumetric patch sampling → 3D encoder-decoder segmentation models → Dice and IoU evaluation.",
    challenges: [
      "Prepared and normalized volumetric MRI data",
      "Compared baseline and attention-enhanced 3D segmentation architectures",
      "Managed GPU memory constraints during patch-based training",
      "Evaluated segmentation quality using Dice score and IoU",
    ],
    benchmarks:
      "Attention-EfficientNet U-Net improved validation Dice from 80.57% to 82.56%, with 75.75% IoU, compared with the baseline 3D U-Net. These are project-reported validation values; no external leaderboard ranking is claimed.",
    lessons: [
      "Three-dimensional models require careful memory and patch-size management",
      "Architecture comparisons should use consistent validation methodology",
      "Dice and IoU provide complementary views of segmentation quality",
    ],
    github: "https://github.com/ShreyanshShakya/Brain-Tumor-Segmentation-using-3D-U-Net-Architectures",
    demo: "",
    relatedProjects: ["speech-emotion-recognition", "weather-prediction"],
  },
  {
    id: "speech-emotion-recognition",
    title: "Speech Emotion Recognition",
    description:
      "IEEE Xplore-published speech emotion recognition research using RAVDESS, MFCC-derived features, data augmentation, and a lightweight 2D CNN.",
    tags: ["Python", "TensorFlow", "Keras", "Librosa", "RAVDESS", "MFCC", "PCA", "CNN"],
    link: "/projects/speech-emotion-recognition",
    problem:
      "Speech emotion recognition requires extracting useful acoustic patterns from variable-length audio and mapping them to a defined set of emotion classes.",
    architecture:
      "RAVDESS audio → augmentation → 13 MFCCs + first- and second-order deltas (39 channels) → 200-frame padding/truncation → PCA (121 components) → 11 × 11 representation resized to 32 × 32 → eight-class 2D CNN.",
    challenges: [
      "Generated pitch-shifted, time-stretched, and noise-augmented audio samples",
      "Combined 13 MFCCs with first- and second-order delta features",
      "Reduced the flattened feature representation with PCA before CNN classification",
      "Identified evaluation leakage in the original notebook: augmentation and PCA fitting occur before the random train/test split, and the test partition is also used as validation data",
    ],
    benchmarks:
      "The IEEE DECoN 2025 paper abstract reports 72% accuracy. This is a paper-reported result, not a leakage-free generalisation estimate: augmentation and PCA were applied before splitting, and the test partition was also used as validation during training. DOI: 10.1109/DECoN67170.2025.11448083.",
    lessons: [
      "The exact feature transformation and PCA artifact are required to reproduce raw-audio predictions",
      "Augmentation must happen after splitting original recordings to prevent related samples crossing partitions",
      "Fit dimensionality-reduction transforms on training data only and reserve an untouched test set for final evaluation",
    ],
    github: "https://github.com/ShreyanshShakya/EmotionRecognition",
    demo: "",
    relatedProjects: ["brain-mri-segmentation", "weather-prediction"],
  },
  {
    id: "distributed-ml-training",
    title: "Distributed ML Training Framework",
    description:
      "Developed an MVP for coordinating machine-learning training across heterogeneous computers, combining PyTorch Distributed Data Parallel with node registration, telemetry, and job scheduling.",
    tags: ["Python", "PyTorch DDP", "gRPC", "SQLite", "Distributed Systems", "Scheduling"],
    link: "/projects/distributed-ml-training",
    problem:
      "Consumer laptops have uneven CPU, RAM, and GPU capabilities, making it challenging to coordinate training jobs and monitor available compute resources across a local network.",
    architecture:
      "Node agents → gRPC-based cluster management and telemetry → SQLite state and job queue → resource-aware scheduler → PyTorch DDP training.",
    challenges: [
      "Implemented node registration and periodic hardware telemetry",
      "Connected job submission with a persistent queue",
      "Added basic resource-aware scheduling across registered nodes",
      "Tested local multi-process execution and simulated multi-node workflows",
    ],
    benchmarks:
      "MVP validation focused on cluster orchestration and telemetry. Multi-node behavior was partly simulated; do not present it as a production-scale distributed training benchmark.",
    lessons: [
      "Cluster orchestration and model-gradient synchronization are separate responsibilities",
      "Telemetry is needed to make resource-aware scheduling decisions",
      "Networking, process startup, and heterogeneous hardware complicate distributed training",
    ],
    github: "https://github.com/ShreyanshShakya/Distributed-ML-Training",
    demo: "",
    relatedProjects: ["agentforge", "weather-prediction"],
  },
];
  {
    id: "gridlock",
    title: "GridLock — Traffic Demand Prediction",
    description:
      "Built a traffic-demand prediction solution using gradient-boosting models, with experiments focused on validation design, distribution shift, and road-type-aware prediction.",
    tags: ["Python", "XGBoost", "CatBoost", "LightGBM", "Feature Engineering"],
    link: "/projects/gridlock",
    problem:
      "Traffic demand varies by time and road type, and validation data may not fully reflect the distribution encountered during evaluation.",
    architecture:
      "Feature preparation → gradient-boosting models → error analysis → road-type-aware model blending.",
    challenges: [
      "Analyzed prediction errors across time and road types",
      "Investigated differences between local validation and target evaluation",
      "Compared XGBoost, CatBoost, and LightGBM approaches",
      "Tested model blending and road-type-aware routing strategies",
    ],
    benchmarks:
      "The repository README reports 91.946 for the final Version B leaderboard result. Its post-competition test-label analysis is documented separately from model selection; this score is not presented as a rank or award.",
    lessons: [
      "Validation design can be as important as model complexity",
      "Different boosting models may perform differently across data regimes",
      "Error analysis helps identify distribution shift and model weaknesses",
    ],
    github: "https://github.com/ShreyanshShakya/Traffic-Demand-Prediction---GridLock-Hackathon2026",
    demo: "",
    relatedProjects: ["weather-prediction", "speech-emotion-recognition"],
  },

  {
    id: "realtyai",
    title: "RealtyAI — Real-Estate RAG Assistant",
    description:
      "Built a retrieval-augmented assistant for real-estate project information using embeddings, ChromaDB, hybrid retrieval, and an OpenRouter-backed chat interface in Streamlit.",
    tags: ["Python", "RAG", "ChromaDB", "Embeddings", "Hybrid Retrieval", "OpenRouter", "Streamlit"],
    link: "/projects/realtyai",
    problem:
      "Real-estate project information can be distributed across multiple documents and pages; retrieval should surface relevant context before the language model forms a response.",
    architecture:
      "Project information → document preparation → sentence-transformer embeddings → ChromaDB vector store → hybrid retrieval → context assembly → OpenRouter-backed response → Streamlit interface.",
    challenges: [
      "Prepared project information as retrieval-ready documents",
      "Built an embedding and ChromaDB indexing workflow",
      "Combined lexical and semantic retrieval in a hybrid retriever",
      "Passed retrieved context to an OpenRouter-backed generation client",
    ],
    benchmarks:
      "No dataset-size, retrieval-quality, response-quality, or deployment metric is claimed.",
    lessons: [
      "Retrieval quality depends on document preparation as well as embedding similarity",
      "Hybrid retrieval can combine complementary lexical and semantic signals",
      "Generated answers should remain grounded in retrieved project context",
    ],
    github: "",
    demo: "",
    relatedProjects: ["agentforge", "ai-research-orchestrator"],
  },
  {
    id: "ai-research-orchestrator",
    title: "Aster — Distributed AI Research Scientist",
    description:
      "Built a hackathon-stage research orchestration MVP that turns an ML question into a literature brief, falsifiable hypothesis, bounded experiment plan, worker execution, analysis, and an evidence-labelled Markdown report.",
    tags: ["Node.js", "LLM APIs", "Multi-Agent Systems", "PyTorch DDP", "gRPC", "Docker", "Experiment Orchestration"],
    link: "/projects/ai-research-orchestrator",
    problem:
      "ML experimentation spans literature review, hypothesis design, experiment planning, compute coordination, and result interpretation; Aster connects these stages in one inspectable workflow.",
    architecture:
      "Research question → literature and hypothesis agents → human-reviewed experiment plan → simulated workers or optional DMLF bridge → result analysis, run timeline, and reproducibility manifest.",
    challenges: [
      "Kept research plans bounded and added a critic step with explicit caveats and human-approval requirements",
      "Integrated an asynchronous worker protocol with job submission, status polling, progress updates, and metric collection",
      "Connected the orchestration layer to the separate Distributed ML Training Framework",
      "Recorded run provenance and distinguished simulated results from real execution",
    ],
    benchmarks:
      "The default offline workflow uses deterministic agents and simulated workers; its preset metrics are not benchmark evidence. The repository documents a two-node DMLF synthetic execution smoke test and an MNIST path, but benchmark claims should be made only from a completed run with documented data provenance.",
    lessons: [
      "Research orchestration needs explicit review gates and inspectable intermediate artifacts",
      "Distributed execution and scientific evidence are separate concerns",
      "Run manifests and clear simulated-versus-real labels make results easier to audit",
    ],
    github: "https://github.com/ShreyanshShakya/Aster",
    demo: "",
    relatedProjects: ["distributed-ml-training", "agentforge"],
  },
  {
    id: "weather-prediction",
    title: "Weather Prediction System",
    description:
      "Built a city-level weather forecasting pipeline using historical observations, lag-based feature engineering, and XGBoost, with a FastAPI service and Gradio interface documented in the project repository.",
    tags: ["Python", "XGBoost", "Pandas", "Time Series", "FastAPI", "Docker", "Gradio"],
    link: "/projects/weather-prediction",
    problem:
      "City-level weather prediction requires handling temporal patterns and location-specific observations across a large historical dataset.",
    architecture:
      "Historical observations → preprocessing and lag features → city-specific XGBoost models → prediction API and user interface.",
    challenges: [
      "Prepared historical weather observations for modeling",
      "Designed lag-based features for time-dependent prediction",
      "Organized training around city-specific models",
      "Integrated prediction logic with an API and application interface",
    ],
    benchmarks:
      "The repository documents city-specific XGBoost training, a FastAPI serving layer, a Gradio interface, Docker packaging, and a Hugging Face model repository. No dataset-size or comparative accuracy claim is made here.",
    lessons: [
      "Feature engineering and temporal validation are important for forecasting",
      "Location-specific models can capture local patterns",
      "A prediction interface helps make model outputs accessible",
    ],
    github: "https://github.com/ShreyanshShakya/Weather-Prediction",
    demo: "",
    relatedProjects: ["gridlock", "speech-emotion-recognition"],
  },
];
