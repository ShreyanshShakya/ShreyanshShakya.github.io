export interface ArchitectureNode {
  id: string;
  title: string;
  subtitle?: string;
  kind: NodeKind;
  x: number;
  y: number;
  width?: number;
  height?: number;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  color?: "primary" | "secondary" | "success" | "warning";
}

export interface ArchitectureDefinition {
  title: string;
  subtitle?: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  footer?: string;
}

export type NodeKind =
  | "input"
  | "control"
  | "process"
  | "agent"
  | "model"
  | "data"
  | "output"
  | "safety"
  | "system";

export const architectures: Record<string, ArchitectureDefinition> = {
  "distributed-ml-training": {
    title: "Distributed ML Training Framework",
    subtitle: "Cluster management + PyTorch DDP worker plane",

    nodes: [
      {
        id: "user",
        title: "User / CLI",
        subtitle: "Submit training job",
        kind: "input",
        x: 170,
        y: 150,
        width: 220,
        height: 86,
      },

      {
        id: "manager",
        title: "Cluster Manager",
        subtitle: "gRPC + scheduler",
        kind: "control",
        x: 470,
        y: 150,
        width: 240,
        height: 86,
      },

      {
        id: "registry",
        title: "SQLite Registry",
        subtitle: "Nodes + job state",
        kind: "data",
        x: 470,
        y: 290,
        width: 240,
        height: 78,
      },

      {
        id: "agent-a",
        title: "Node Agent A",
        subtitle: "Telemetry + hardware profile",
        kind: "agent",
        x: 820,
        y: 120,
        width: 250,
        height: 86,
      },

      {
        id: "agent-b",
        title: "Node Agent B",
        subtitle: "Telemetry + hardware profile",
        kind: "agent",
        x: 820,
        y: 270,
        width: 250,
        height: 86,
      },

      {
        id: "worker-a",
        title: "DDP Worker A",
        subtitle: "PyTorch / NCCL",
        kind: "model",
        x: 820,
        y: 450,
        width: 250,
        height: 86,
      },

      {
        id: "worker-b",
        title: "DDP Worker B",
        subtitle: "PyTorch / Gloo",
        kind: "model",
        x: 820,
        y: 590,
        width: 250,
        height: 86,
      },
    ],

    edges: [
      {
        from: "user",
        to: "manager",
        label: "job submission",
        color: "primary",
      },
      {
        from: "manager",
        to: "registry",
        label: "state",
        color: "secondary",
      },
      {
        from: "manager",
        to: "agent-a",
        label: "gRPC",
        color: "primary",
      },
      {
        from: "manager",
        to: "agent-b",
        label: "gRPC",
        color: "primary",
      },
      {
        from: "agent-a",
        to: "worker-a",
        label: "launch",
        color: "success",
      },
      {
        from: "agent-b",
        to: "worker-b",
        label: "launch",
        color: "success",
      },
      {
        from: "agent-a",
        to: "manager",
        label: "telemetry",
        dashed: true,
        color: "secondary",
      },
      {
        from: "agent-b",
        to: "manager",
        label: "telemetry",
        dashed: true,
        color: "secondary",
      },
    ],

    footer:
      "Heterogeneous consumer nodes coordinated through the cluster-management layer.",
  },

  "ai-research-orchestrator": {
    title: "Aster",
    subtitle: "Distributed AI research orchestration",

    nodes: [
      {
        id: "question",
        title: "Research Question",
        subtitle: "Problem intake",
        kind: "input",
        x: 180,
        y: 170,
      },

      {
        id: "planner",
        title: "Research Planner",
        subtitle: "Question-aware plan",
        kind: "control",
        x: 470,
        y: 170,
      },

      {
        id: "retrieval",
        title: "Literature Retrieval",
        subtitle: "OpenAlex / Semantic Scholar",
        kind: "data",
        x: 760,
        y: 170,
        width: 250,
      },

      {
        id: "analysis",
        title: "Research Agents",
        subtitle: "Analyze evidence",
        kind: "agent",
        x: 470,
        y: 350,
      },

      {
        id: "experiment",
        title: "Experiment Planner",
        subtitle: "Metrics + training plan",
        kind: "process",
        x: 760,
        y: 350,
      },

      {
        id: "workers",
        title: "Distributed Workers",
        subtitle: "DMLF / PyTorch DDP",
        kind: "model",
        x: 760,
        y: 520,
      },

      {
        id: "report",
        title: "Research Brief",
        subtitle: "Evidence + results",
        kind: "output",
        x: 470,
        y: 520,
      },
    ],

    edges: [
      { from: "question", to: "planner", color: "primary" },
      { from: "planner", to: "retrieval", color: "secondary" },
      { from: "retrieval", to: "analysis", color: "secondary" },
      { from: "analysis", to: "experiment", color: "primary" },
      { from: "experiment", to: "workers", color: "success" },
      { from: "workers", to: "report", color: "success" },
      { from: "analysis", to: "report", color: "primary" },
    ],

    footer:
      "Offline-demo mode uses deterministic agents and simulated workers where external services are unavailable.",
  },

  "agentforge": {
    title: "AgentForge",
    subtitle: "Local multi-agent software engineering assistant",

    nodes: [
      {
        id: "request",
        title: "Software Request",
        subtitle: "User requirements",
        kind: "input",
        x: 180,
        y: 170,
      },

      {
        id: "analyst",
        title: "Analyst",
        subtitle: "Requirements analysis",
        kind: "agent",
        x: 470,
        y: 110,
      },

      {
        id: "architect",
        title: "Architect",
        subtitle: "System design",
        kind: "agent",
        x: 470,
        y: 260,
      },

      {
        id: "critic",
        title: "Critic",
        subtitle: "Review + critique",
        kind: "agent",
        x: 760,
        y: 185,
      },

      {
        id: "planner",
        title: "Planner",
        subtitle: "Implementation plan",
        kind: "control",
        x: 760,
        y: 365,
      },

      {
        id: "generator",
        title: "File Planner + Coder",
        subtitle: "Ollama / local LLM",
        kind: "model",
        x: 980,
        y: 275,
        width: 220,
      },

      {
        id: "validator",
        title: "Validator",
        subtitle: "Syntax + imports + pytest",
        kind: "safety",
        x: 980,
        y: 450,
        width: 220,
      },

      {
        id: "fixer",
        title: "Bounded Fixer",
        subtitle: "Repair loop + history",
        kind: "agent",
        x: 760,
        y: 540,
        width: 220,
      },

      {
        id: "memory",
        title: "Project Memory",
        subtitle: "Embeddings + MD5 cache",
        kind: "data",
        x: 470,
        y: 540,
        width: 220,
      },

      {
        id: "output",
        title: "Validated Project",
        subtitle: "Generated files + tests",
        kind: "output",
        x: 980,
        y: 610,
        width: 220,
      },
    ],

    edges: [
      {
        from: "request",
        to: "analyst",
        color: "primary",
      },
      {
        from: "request",
        to: "architect",
        color: "primary",
      },
      {
        from: "analyst",
        to: "critic",
        color: "secondary",
      },
      {
        from: "architect",
        to: "critic",
        color: "secondary",
      },
      {
        from: "critic",
        to: "planner",
        color: "warning",
      },
      {
        from: "planner",
        to: "generator",
        color: "success",
      },
      {
        from: "generator",
        to: "validator",
        color: "success",
      },
      {
        from: "validator",
        to: "fixer",
        color: "warning",
      },
      {
        from: "fixer",
        to: "generator",
        dashed: true,
        color: "warning",
      },
      {
        from: "validator",
        to: "output",
        color: "success",
      },
      {
        from: "memory",
        to: "analyst",
        dashed: true,
        color: "secondary",
      },
    ],

    footer:
      "Local Ollama inference supports planning, code generation, syntax/import/pytest validation, and bounded repair. Optional interfaces and integration checks are not part of the core path.",
  },

  "brain-mri-segmentation": {
    title: "Brain Tumor Segmentation",
    subtitle: "BraTS 2020 volumetric MRI segmentation",

    nodes: [
      {
        id: "data",
        title: "BraTS 2020",
        subtitle: "3D MRI volumes",
        kind: "input",
        x: 180,
        y: 180,
      },

      {
        id: "preprocess",
        title: "Preprocessing",
        subtitle: "Normalization + patches",
        kind: "process",
        x: 470,
        y: 180,
      },

      {
        id: "baseline",
        title: "Baseline 3D U-Net",
        subtitle: "Dice 0.8057",
        kind: "model",
        x: 760,
        y: 120,
      },

      {
        id: "efficient",
        title: "EfficientNet U-Net",
        subtitle: "Dice 0.8157",
        kind: "model",
        x: 760,
        y: 270,
      },

      {
        id: "attention",
        title: "Attention + EfficientNet",
        subtitle: "Dice 82.56% · IoU 75.75%",
        kind: "model",
        x: 760,
        y: 420,
        width: 250,
      },

      {
        id: "evaluation",
        title: "Validation",
        subtitle: "Dice + segmentation metrics",
        kind: "output",
        x: 470,
        y: 450,
      },
    ],

    edges: [
      {
        from: "data",
        to: "preprocess",
        color: "primary",
      },
      {
        from: "preprocess",
        to: "baseline",
        color: "success",
      },
      {
        from: "preprocess",
        to: "efficient",
        color: "success",
      },
      {
        from: "preprocess",
        to: "attention",
        color: "success",
      },
      {
        from: "baseline",
        to: "evaluation",
        color: "secondary",
      },
      {
        from: "efficient",
        to: "evaluation",
        color: "secondary",
      },
      {
        from: "attention",
        to: "evaluation",
        color: "success",
      },
    ],

    footer:
      "Best project-reported validation result: Dice 82.56% and IoU 75.75% using the Attention + EfficientNet architecture.",
  },

  "optimus": {
    title: "Optimus",
    subtitle: "Safety-constrained EnergyPlus control loop",

    nodes: [
      {
        id: "simulation",
        title: "EnergyPlus",
        subtitle: "Building simulation",
        kind: "input",
        x: 180,
        y: 180,
      },

      {
        id: "state",
        title: "Simulation State",
        subtitle: "Temperature + load + time",
        kind: "data",
        x: 470,
        y: 180,
        width: 240,
      },

      {
        id: "controller",
        title: "AI Controller",
        subtitle: "Local LLM / deterministic fallback",
        kind: "control",
        x: 770,
        y: 180,
        width: 270,
      },

      {
        id: "safety",
        title: "Safety Validator",
        subtitle: "Bounds + constraints",
        kind: "safety",
        x: 770,
        y: 360,
      },

      {
        id: "action",
        title: "Bounded Control Action",
        subtitle: "Schedule override",
        kind: "output",
        x: 470,
        y: 360,
        width: 240,
      },

      {
        id: "audit",
        title: "Audit / Metrics",
        subtitle: "Traceable decisions",
        kind: "process",
        x: 180,
        y: 360,
      },
    ],

    edges: [
      {
        from: "simulation",
        to: "state",
        color: "primary",
      },
      {
        from: "state",
        to: "controller",
        color: "secondary",
      },
      {
        from: "controller",
        to: "safety",
        color: "warning",
      },
      {
        from: "safety",
        to: "action",
        color: "success",
      },
      {
        from: "action",
        to: "simulation",
        color: "primary",
      },
      {
        from: "action",
        to: "audit",
        dashed: true,
        color: "secondary",
      },
      {
        from: "audit",
        to: "simulation",
        dashed: true,
        color: "secondary",
      },
    ],

    footer:
      "Control actions remain bounded by explicit safety constraints before being applied to the simulation.",
  },

  "speech-emotion-recognition": {
    title: "Speech Emotion Recognition",
    subtitle: "Audio preprocessing + neural emotion classification",

    nodes: [
      {
        id: "audio",
        title: "Audio Input",
        subtitle: "Speech waveform",
        kind: "input",
        x: 180,
        y: 180,
      },

      {
        id: "preprocess",
        title: "Preprocessing",
        subtitle: "Cleaning + augmentation",
        kind: "process",
        x: 470,
        y: 180,
      },

      {
        id: "features",
        title: "MFCC / Features",
        subtitle: "Time-frequency representation",
        kind: "data",
        x: 760,
        y: 180,
      },

      {
        id: "cnn",
        title: "CNN",
        subtitle: "Spatial feature extraction",
        kind: "model",
        x: 620,
        y: 380,
      },

      {
        id: "bilstm",
        title: "BiLSTM",
        subtitle: "Temporal modelling",
        kind: "model",
        x: 900,
        y: 380,
      },

      {
        id: "emotion",
        title: "Emotion Prediction",
        subtitle: "Emotion classes",
        kind: "output",
        x: 760,
        y: 540,
        width: 240,
      },
    ],

    edges: [
      {
        from: "audio",
        to: "preprocess",
        color: "primary",
      },
      {
        from: "preprocess",
        to: "features",
        color: "secondary",
      },
      {
        from: "features",
        to: "cnn",
        color: "success",
      },
      {
        from: "features",
        to: "bilstm",
        color: "success",
      },
      {
        from: "cnn",
        to: "emotion",
        color: "success",
      },
      {
        from: "bilstm",
        to: "emotion",
        color: "success",
      },
    ],

    footer:
      "Published research focuses on data augmentation and lightweight CNN-based speech emotion recognition.",
  },


  "gridlock": {
    title: "GridLock — Traffic Demand Prediction",
    subtitle: "Feature engineering + gradient-boosting model comparison",

    nodes: [
      {
        id: "traffic-data",
        title: "Traffic Data",
        subtitle: "Time + road attributes",
        kind: "input",
        x: 150,
        y: 240,
        width: 190,
      },
      {
        id: "features",
        title: "Feature Engineering",
        subtitle: "Temporal + road-type features",
        kind: "process",
        x: 375,
        y: 240,
        width: 200,
      },
      {
        id: "models",
        title: "Boosting Models",
        subtitle: "XGBoost / CatBoost / LightGBM",
        kind: "model",
        x: 610,
        y: 240,
        width: 220,
      },
      {
        id: "blend",
        title: "Error Analysis + Blending",
        subtitle: "Road-type-aware experiments",
        kind: "control",
        x: 850,
        y: 240,
        width: 210,
      },
      {
        id: "prediction",
        title: "Demand Prediction",
        subtitle: "Traffic demand estimates",
        kind: "output",
        x: 1080,
        y: 240,
        width: 190,
      },
      {
        id: "validation",
        title: "Validation",
        subtitle: "Holdout error + distribution shift",
        kind: "data",
        x: 610,
        y: 430,
        width: 230,
      },
    ],

    edges: [
      { from: "traffic-data", to: "features", color: "primary" },
      { from: "features", to: "models", color: "secondary" },
      { from: "models", to: "blend", color: "success" },
      { from: "blend", to: "prediction", color: "success" },
      { from: "models", to: "validation", color: "secondary" },
      { from: "validation", to: "blend", label: "error analysis", dashed: true, color: "warning" },
    ],

    footer:
      "Model selection and blending are evaluated against held-out data; no leaderboard score is assumed by this diagram.",
  },

  "weather-prediction": {
    title: "Weather Prediction",
    subtitle: "Large-scale city-specific ML forecasting",

    nodes: [
      {
        id: "history",
        title: "Historical Weather",
        subtitle: "90 GB dataset",
        kind: "input",
        x: 180,
        y: 180,
        width: 230,
      },

      {
        id: "preprocess",
        title: "Preprocessing",
        subtitle: "Cleaning + feature engineering",
        kind: "process",
        x: 470,
        y: 180,
        width: 240,
      },

      {
        id: "city",
        title: "City-Specific Models",
        subtitle: "Thousands of locations",
        kind: "control",
        x: 780,
        y: 180,
        width: 250,
      },

      {
        id: "xgboost",
        title: "XGBoost",
        subtitle: "Per-city forecasting",
        kind: "model",
        x: 780,
        y: 370,
      },

      {
        id: "api",
        title: "FastAPI",
        subtitle: "Prediction serving",
        kind: "system",
        x: 470,
        y: 370,
      },

      {
        id: "forecast",
        title: "Forecast Output",
        subtitle: "Temperature / weather predictions",
        kind: "output",
        x: 180,
        y: 370,
        width: 230,
      },
    ],

    edges: [
      {
        from: "history",
        to: "preprocess",
        color: "primary",
      },
      {
        from: "preprocess",
        to: "city",
        color: "secondary",
      },
      {
        from: "city",
        to: "xgboost",
        color: "success",
      },
      {
        from: "xgboost",
        to: "api",
        color: "success",
      },
      {
        from: "api",
        to: "forecast",
        color: "primary",
      },
    ],

    footer:
      "City-specific XGBoost models are exposed through an API-oriented serving layer.",
  },
  "realtyai": {
    title: "RealtyAI",
    subtitle: "Retrieval-augmented real-estate project assistant",
    nodes: [
      { id: "source", title: "Project Sources", subtitle: "Prepared project information", kind: "input", x: 120, y: 150, width: 190 },
      { id: "documents", title: "Document Builder", subtitle: "Chunking + metadata", kind: "process", x: 400, y: 150, width: 190 },
      { id: "embed", title: "Embeddings", subtitle: "Sentence Transformers", kind: "model", x: 680, y: 150, width: 190 },
      { id: "vector", title: "ChromaDB", subtitle: "Vector index", kind: "data", x: 960, y: 150, width: 190 },
      { id: "hybrid", title: "Hybrid Retriever", subtitle: "Lexical + semantic", kind: "control", x: 120, y: 430, width: 190 },
      { id: "context", title: "Context Builder", subtitle: "Retrieved evidence", kind: "process", x: 400, y: 430, width: 190 },
      { id: "llm", title: "OpenRouter Client", subtitle: "Context-grounded response", kind: "model", x: 680, y: 430, width: 190 },
      { id: "ui", title: "Streamlit UI", subtitle: "Chat interface", kind: "output", x: 960, y: 430, width: 190 },
    ],
    edges: [
      { from: "source", to: "documents", color: "primary" },
      { from: "documents", to: "embed", color: "secondary" },
      { from: "embed", to: "vector", color: "secondary" },
      { from: "vector", to: "hybrid", color: "primary" },
      { from: "documents", to: "hybrid", color: "secondary", dashed: true },
      { from: "hybrid", to: "context", color: "primary" },
      { from: "context", to: "llm", color: "success" },
      { from: "llm", to: "ui", color: "success" },
    ],
    footer: "Retrieval and response generation are separated; no retrieval-quality or deployment benchmark is claimed.",
  },
};
