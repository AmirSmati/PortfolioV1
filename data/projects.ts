export const projects = [
  {
    id: "ai-agent-harness",
    title: "AI Agent Harness (AIden)",
    subtitle: "Orchestration Framework",
    description:
      "A modular local autonomous agent runtime with graph-based execution, tool registry, decision providers (Laya/Strands Decider), and MCP-ready architecture. Built from scratch in Python with Ollama, Pydantic, and a pluggable graph executor.",
    tags: ["Python", "Ollama", "Pydantic", "Graph Executor", "Tool Registry", "Decision Providers", "MCP"],
    href: "/work/ai-agent-harness",
    github: "https://github.com/AmirSmati/AIden",
    mermaidDiagrams: [] as const,
  },
  {
    id: "easyapply",
    title: "EasyApply",
    subtitle: "Job Application Automation",
    description:
      "An automation workflow to reduce repetitive tasks in job searching and application processes, using APIs and browser automation to extract and process information from job listings with modular, repeatable workflow components.",
    tags: ["Python", "FastAPI", "JavaScript", "APIs", "Playwright", "Automation"],
    href: "/work/easyapply",
    mermaidDiagrams: [] as const,
  },
  {
    id: "auditron",
    title: "AudiTron",
    subtitle: "Access Auditing Assistant",
    description:
      "An assistant integrating natural-language requests with structured data and controlled operational tools for access auditing, featuring permission-aware retrieval, RBAC/ABAC, and MCP/MCO integration. Accepted at ICAART 2026.",
    tags: ["Python", "MCP", "MCO", "APIs", "RBAC", "ABAC", "Access Control", "ICAART 2026"],
    href: "/work/auditron",
    mermaidDiagrams: [] as const,
  },
  {
    id: "drone-swarm-simulation",
    title: "Firewatch Swarm (Fireswarm)",
    subtitle: "Multi-Agent Environment",
    description:
      "A 2D fire-response simulation where a fleet of drones responds to user-created fires. Uses Strands Decider 2B for dispatch policy selection (severity-first vs oldest-first) and en-route rerouting decisions. Includes regression tests and Amazon Bedrock briefing prototype.",
    tags: ["Python", "Pygame", "Multi-Agent Systems", "2D Simulation", "Strands Decider", "Amazon Bedrock"],
    href: "/work/drone-swarm-simulation",
    github: "https://github.com/AmirSmati/Fireswarm",
    mermaidDiagrams: [] as const,
  },
  {
    id: "airllm-experiment",
    title: "AirLLM Experiment",
    subtitle: "LLM Inference Research",
    description:
      "Experiments with AirLLM for running large language models on limited GPU memory, exploring model offloading, quantization, and inference optimization techniques.",
    tags: ["Python", "AirLLM", "LLM Inference", "Quantization", "GPU Optimization"],
    href: "/work/airllm-experiment",
    github: "https://github.com/AmirSmati/AirLLM_experiment",
    mermaidDiagrams: [] as const,
  },
  {
    id: "dalandai",
    title: "DalandAI",
    subtitle: "LLM Infrastructure Platform",
    description:
      "A large-scale Python platform for LLM infrastructure and orchestration, featuring Docker containerization, multi-model management, and advanced routing capabilities for production LLM workloads.",
    tags: ["Python", "Docker", "LLM Infrastructure", "Model Orchestration", "Production"],
    href: "/work/dalandai",
    github: "https://github.com/AmirSmati/DalandAI",
    mermaidDiagrams: [] as const,
  },
  {
    id: "pfe-final",
    title: "BH Bank Access Management Platform (PFE_Final)",
    subtitle: "Enterprise Security Platform",
    description:
      "Final-year project at BH Bank: an internal platform managing application access rights across 1,400 applications. Implements user/application management, authentication, role/profile assignment, access-request workflows, and AI-supported auditing assistant. Private repository.",
    tags: ["TypeScript", "PostgreSQL", "PL/pgSQL", "RBAC", "ABAC", "AI Assistant", "Enterprise", "Private"],
    href: "/work/pfe-final",
    private: true,
    mermaidDiagrams: [] as const,
  },
] as const;

export const projectDetails = {
  "ai-agent-harness": {
    title: "AI Agent Harness (AIden)",
    subtitle: "Orchestration Framework",
    overview:
      "AIden is a modular local autonomous agent runtime built from scratch in Python. It features a graph-based execution engine, a pluggable tool registry, multiple decision providers (Laya, Strands Decider), and an MCP-ready architecture. The system is designed for local-first agent execution with Ollama models and provides a clean abstraction layer for building autonomous agents.",
    problem:
      "Existing agent frameworks are often cloud-dependent, heavyweight, or lack proper separation between reasoning, tool execution, and decision-making. There's a need for a lightweight, local-first agent runtime with clear architectural boundaries and pluggable components.",
    architecture: [
      "Graph-based execution engine (GraphExecutor) with nodes and edges",
      "ReasonNode — LLM-powered reasoning and planning",
      "ToolNode — Tool registry with dynamic discovery and execution",
      "FinalNode — Response formatting and termination",
      "Pluggable ModelProvider abstraction (Ollama, Groq, etc.)",
      "Pluggable DecisionProvider abstraction (Laya, Strands Decider)",
      "ToolRegistry with async execution and type-safe tool definitions",
      "AgentState for persistent state management across graph steps",
    ],
    technicalApproach:
      "AIden uses a directed graph where nodes represent reasoning, tool use, or final answer steps. The GraphExecutor traverses this graph based on edge routing (conditional or unconditional). Model providers and decision providers are abstracted behind interfaces, allowing hot-swapping. Tools are registered dynamically and execute in isolation. The architecture is designed to be MCP-compatible for future tool/server integration.",
    implementation: [
      "Graph executor with configurable max steps and cycle detection",
      "ReasonNode: generates structured reasoning and tool calls",
      "ToolNode: executes registered tools with argument validation",
      "FinalNode: formats final answer from agent state",
      "ModelProvider base class with Ollama implementation",
      "DecisionProvider base class with Laya implementation (Strands Decider ready)",
      "ToolRegistry with register/get/list/execute async methods",
      "CalculatorTool as built-in example tool",
      "TypeScript-style type hints throughout (Pydantic models)",
    ],
    challenges: [
      "Balancing graph flexibility with deterministic execution guarantees",
      "Designing clean provider abstractions without over-engineering",
      "Handling async tool execution within synchronous graph traversal",
      "Maintaining type safety across dynamic tool registration",
    ],
    technologies: [
      "Python",
      "Ollama",
      "Pydantic",
      "Graph Executor",
      "Tool Registry",
      "Decision Providers",
      "MCP Ready",
      "Laya",
      "Strands Decider",
    ],
    mermaidDiagrams: [
      {
        title: "AIden Agent Graph Architecture",
        code: `graph TD
    Start[User Task] --> Reason[ReasonNode: LLM Reasoning]
    Reason -->|route: tool| Tool[ToolNode: Execute Tool]
    Reason -->|route: final| Final[FinalNode: Format Answer]
    Tool --> Reason
    Final --> End[Return Result]

    subgraph Providers
      Model[ModelProvider: Ollama/Groq]
      Decision[DecisionProvider: Laya/Strands Decider]
      Registry[ToolRegistry: Calculator, Custom]
    end

    Reason -.-> Model
    Reason -.-> Decision
    Tool -.-> Registry`,
      },
      {
        title: "Component Dependencies",
        code: `graph LR
    Agent[Agent] --> Graph[Graph]
    Agent --> Executor[GraphExecutor]
    Agent --> Model[ModelProvider]
    Agent --> Registry[ToolRegistry]

    Graph --> ReasonNode[ReasonNode]
    Graph --> ToolNode[ToolNode]
    Graph --> FinalNode[FinalNode]

    ReasonNode --> Model
    ToolNode --> Registry
    FinalNode --> State[AgentState]

    Registry --> Tools[Registered Tools]
    Model --> Ollama[Ollama]
    Model --> Groq[Groq]`,
      },
    ],
  },
  "easyapply": {
    title: "EasyApply",
    subtitle: "Job Application Automation",
    overview:
      "An automation workflow designed to reduce repetitive tasks in job searching and application processes. The system uses APIs and browser automation to extract and process information from job listings, with modular scripts and workflow components for repeatable automation tasks.",
    problem:
      "Job searching involves repetitive manual tasks: finding listings, extracting key information, tailoring applications, and tracking submissions. This process is time-consuming and error-prone when done manually.",
    architecture: [
      "API-based job listing aggregation",
      "Browser automation with Playwright for dynamic sites",
      "Modular workflow components for repeatable tasks",
      "Structured data extraction from job postings",
      "Application tracking and management",
    ],
    technicalApproach:
      "The system combines API integrations with browser automation to handle both structured and unstructured job listing sources. Workflows are built as composable modules that can be chained together for different automation scenarios.",
    implementation: [
      "Job listing extraction from multiple sources via APIs and scraping",
      "Automated form filling and application submission",
      "Modular script architecture for easy maintenance and extension",
      "Configuration-driven workflows for different job platforms",
    ],
    challenges: [
      "Handling anti-bot measures on job platforms",
      "Maintaining reliability across diverse website structures",
      "Managing rate limits and API quotas",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "JavaScript",
      "Playwright",
      "APIs",
      "Automation",
    ],
    mermaidDiagrams: [] as const,
  },
  "auditron": {
    title: "AudiTron",
    subtitle: "Access Auditing Assistant",
    overview:
      "AudiTron is a secure AI-orchestrated auditing architecture implementing privilege-gated data actions and function-scoped control. It layers a Model Context Protocol (MCP) and a Model Context Operator (MCO) over an LLM to enable natural auditor–AI interaction while enforcing strict privilege verification and routing all read/write operations through secure API functions. The design emphasizes intent classification, conflict checking, and evidence extraction from diverse data artifacts (CSV exports, PDF logs) without granting the LLM direct database visibility. Accepted at ICAART 2026 (International Conference on Agents and Artificial Intelligence).",
    problem:
      "Auditing in regulated environments (finance, telecom, public administration) remains manual, labor-intensive, and fragmented. Integrating LLMs introduces security risks: unauthorized data access, privilege escalation, and prompt injection. Existing approaches (RAG, plugin systems, centralized aggregators) lack auditable, domain-governed privilege enforcement tailored for regulated environments.",
    architecture: [
      "LLM Layer: Intent classification and parameter extraction only (no data access)",
      "MCP Layer: Privilege verification (RBAC/ABAC), tool/API selection, denial logging",
      "MCO Layer: Authorized task execution, response formatting (JSON + human-readable)",
      "Secure APIs / Toolbox: Parameterized DB access, CSV/PDF parsers with privilege checks",
      "Audit Logging: Tamper-evident logging of all actions (authorized and denied)",
      "Operational Database: Primary data source (no secondary vector DB / RAG)",
    ],
    technicalApproach:
      "AUDITRON strictly separates language understanding from execution authority. The LLM classifies user intent and extracts parameters but never receives database credentials or schema. All operations are executed by server-side modules that independently enforce RBAC/ABAC. Four distinct roles with explicit capability boundaries (read-only vs read-write-delete). All operations are logged with user identity, timestamp, operation type, and parameters. The modular architecture allows adding new tools/APIs without architectural changes.",
    implementation: [
      "DB Adapter: Parameterized SQL interface for safe database access",
      "Document Parsers: Extract structured facts from CSV/PDF with privilege checks",
      "Logging Service: Central tamper-evident logging for compliance",
      "Privilege Policy Engine: RBAC/ABAC enforcement with dynamic rules",
      "Orchestration Layer: MCP and MCO with secure API calls",
      "Intent classification: LLM parses auditor query → intent + parameters",
      "Privilege verification: MCP checks RBAC/ABAC before any action",
      "Task execution: MCO executes authorized operations via Secure APIs",
      "Response formatting: Structured JSON + human-readable output",
      "Audit trail: All actions (success/denied) logged with full context",
    ],
    challenges: [
      "Ensuring LLM never accesses sensitive data directly",
      "Handling complex nested RBAC/ABAC permission structures",
      "Maintaining complete audit trails for all operations (including denials)",
      "Balancing automation with human-in-the-loop for critical decisions",
      "Scalability to production systems with millions of records",
    ],
    technologies: [
      "Python",
      "MCP",
      "MCO",
      "APIs",
      "RBAC",
      "ABAC",
      "Access Control",
      "PostgreSQL",
      "CSV/PDF Parsing",
      "Audit Logging",
    ],
    mermaidDiagrams: [
      {
        title: "AUDITRON High-Level Architecture",
        code: `flowchart TD
    User[Auditor: Natural Language Query] --> LLM[LLM Layer: Intent Classification + Parameter Extraction]
    LLM --> MCP[MCP Layer: Privilege Verification + Tool Selection]
    MCP -->|Authorized| MCO[MCO Layer: Execute Task + Format Response]
    MCP -->|Denied| Denial[Return Access Denied + Log]
    MCO --> APIs[Secure APIs / Toolbox: DB Ops, CSV/PDF Extraction]
    APIs --> DB[(Operational Database)]
    MCO --> Log[Audit Logging: Tamper-Evident Record]
    Denial --> Log

    style LLM fill:#f96,stroke:#333
    style MCP fill:#69f,stroke:#333
    style MCO fill:#9f6,stroke:#333
    style Log fill:#f9f,stroke:#333`,
      },
      {
        title: "AUDITRON Workflow (Algorithm 1)",
        code: `flowchart TD
    Start[Initialize System] --> Query[Auditor Submits Query]
    Query --> Intent[LLM Parses Query → Intent + Params]
    Intent --> Check{Intent == General?}
    Check -->|Yes| LLMResponse[LLM Generates Answer]
    Check -->|No| Params[Extract Parameters]
    Params --> Verify{MCP Verifies Privileges?}
    Verify -->|No| Deny[Log DENIED + Return Access Denied]
    Verify -->|Yes| Execute[MCO Executes Authorized Task]
    Execute --> LogExec[Log EXECUTED with Params]
    Execute --> Format[Format Response: JSON + Human]
    LLMResponse --> Return[Return Response]
    Deny --> Return
    LogExec --> Return
    Format --> Return
    Return --> End[Structured Response]`,
      },
    ],
  },
  "drone-swarm-simulation": {
    title: "Firewatch Swarm (Fireswarm)",
    subtitle: "Multi-Agent Environment",
    overview:
      "Firewatch Swarm is a 2D fire-response simulation where a user creates fires on a grid and a fleet of simulated drones responds. A conventional coordinator manages assignments and resource constraints, while Strands Decider 2B selects dispatch policies (severity-first vs oldest-first) and reconsiders en-route drone assignments when more severe fires appear. The project includes regression tests for rerouting decisions, coordinator constraints, and an Amazon Bedrock/Nova Micro briefing prototype for generating factual explanations of dispatch decisions.",
    problem:
      "Coordinating multiple autonomous agents in a dynamic environment requires shared state management, efficient decision-making, and policies that prioritize critical incidents. Traditional rule-based dispatchers lack adaptability; LLM-based agents introduce security and reliability concerns. Strands Decider provides a middle ground: structured, fast decisions with typed outputs.",
    architecture: [
      "2D Pygame simulation environment with grid, base, drones, fires",
      "Incident lifecycle: creation, spread, escalation, suppression, extinguishing",
      "Drone states: IDLE, EN_ROUTE, SUPPRESSING, RETURNING, REFUELING",
      "Coordinator: eligibility, ranking, assignment, minimum resource thresholds",
      "Strands Decider 2B integration: dispatch policy choice + reroute reconsideration",
      "Pattern A: dispatch-policy choice (severity_first / oldest_first)",
      "Pattern B: reconsider assignment (keep_current / reroute_to_<incident_id>)",
      "Amazon Bedrock briefing module: Nova Micro for decision explanations",
      "Regression tests: model mechanics, allocation/movement, rerouting cases",
    ],
    technicalApproach:
      "The simulation advances in ticks. User clicks create fires with severity 1-5. When multiple fires are pending and a drone is available, the coordinator calls Decider to choose a dispatch policy. When a new, more severe fire appears, the coordinator asks Decider whether en-route drones should reroute. Decider returns a typed choice with confidence; low confidence falls back to severity_first. The coordinator enforces operational constraints (battery, water, eligibility). Bedrock briefing generates post-hoc explanations but cannot override decisions.",
    implementation: [
      "Pygame renderer with mouse/keyboard input for fire creation",
      "Fire dynamics: spread mechanics based on severity and time",
      "Drone movement: pathfinding, suppression lifecycle, resource consumption",
      "Allocation module: eligibility, ranking, assignment with conflict avoidance",
      "Decider policy module: HTTP client to local Decider server (port 8099)",
      "Dispatch policy: severity_first (default) vs oldest_first",
      "Reroute decision: only for EN_ROUTE drones, new fire strictly more severe",
      "Evaluation suite: pytest coverage for mechanics, allocation, rerouting",
      "Dockerfile for containerized deployment",
      "Bedrock briefing: boto3 Converse API for Nova Micro (EU Frankfurt)",
    ],
    challenges: [
      "Rerouting only applies to EN_ROUTE drones (not SUPPRESSING)",
      "Escalation-triggered reconsideration not yet implemented",
      "Bedrock access blocked by AWS account verification in dev environment",
      "Decider confidence calibration: low-confidence fallback behavior",
      "CPU vs GPU inference latency for real-time simulation",
    ],
    technologies: [
      "Python",
      "Pygame",
      "Multi-Agent Systems",
      "2D Simulation",
      "Strands Decider",
      "Amazon Bedrock",
      "Nova Micro",
      "Docker",
      "State Management",
    ],
    mermaidDiagrams: [
      {
        title: "Firewatch Swarm Decision Loop",
        code: `flowchart TD
    Click[User Clicks Empty Cell] --> Create[Create Incident + Record Event]
    Create --> Check{More Severe\nFire Appeared?}
    Check -->|No| Policy[Select Dispatch Policy]
    Check -->|Yes| Reroute[Reconsider En-Route Drone]
    Policy --> Options{Policy Options}
    Options -->|severity_first| Assign[Assign Nearest Eligible Drone]
    Options -->|oldest_first| Assign
    Reroute --> Options2{Reroute Options}
    Options2 -->|keep_current| Continue[Continue Current Mission]
    Options2 -->|reroute_to_<id>| Reassign[Update Target Incident]
    Assign --> Tick[Simulation Tick]
    Continue --> Tick
    Reassign --> Tick
    Tick --> Move[Drone Movement]
    Tick --> Spread[Fire Spread]
    Tick --> Suppress[Suppression]
    Tick --> Events[Incident Events]`,
      },
      {
        title: "Strands Decider Integration Patterns",
        code: `graph LR
    subgraph PatternA[Pattern A: Dispatch Policy]
      StateA[State: Unassigned Fires +\nEligible Drones] --> DeciderA[Decider 2B: Choice]
      DeciderA -->|severity_first| CoordinatorA[Coordinator: Assign by Severity]
      DeciderA -->|oldest_first| CoordinatorA
      CoordinatorA --> Assign[Drone Assignment]
    end

    subgraph PatternB[Pattern B: Reroute Reconsideration]
      StateB[State: En-Route Drone +\nNew Severe Fire] --> DeciderB[Decider 2B: Choice]
      DeciderB -->|keep_current| Keep[Maintain Current Target]
      DeciderB -->|reroute_to_<id>| Reroute[Update Target Incident]
      Keep --> Tick[Next Simulation Tick]
      Reroute --> Tick
    end

    subgraph Guardrails
      Fallback[Low Confidence → severity_first]
      Failure[Request Failure → Fallback Policy]
      Constraints[Coordinator Enforces:\nBattery, Water, Eligibility]
    end

    DeciderA -.-> Fallback
    DeciderB -.-> Fallback
    DeciderA -.-> Failure
    DeciderB -.-> Failure
    CoordinatorA -.-> Constraints`,
      },
    ],
  },
  "airllm-experiment": {
    title: "AirLLM Experiment",
    subtitle: "LLM Inference Research",
    overview:
      "Experiments with AirLLM for running large language models on limited GPU memory. AirLLM enables model offloading, layer-wise inference, and quantization techniques to run models larger than VRAM capacity. This project explores the trade-offs between inference speed, memory usage, and model quality.",
    problem:
      "Running large language models locally requires significant GPU memory. Many researchers and developers have limited VRAM (8-16GB) but want to experiment with 7B-70B parameter models. AirLLM addresses this by offloading layers to CPU/RAM and using quantization.",
    architecture: [
      "AirLLM core: layer-wise model loading and offloading",
      "Quantization support: 4-bit, 8-bit via bitsandbytes/GPTQ",
      "CPU/RAM offloading for layers not fitting in VRAM",
      "Streaming inference with progressive layer loading",
      "Integration with Hugging Face Transformers model hub",
      "Memory profiling and optimization utilities",
    ],
    technicalApproach:
      "AirLLM loads model layers on-demand during inference, keeping only active layers in GPU memory. Inactive layers reside in CPU RAM or disk. Quantization reduces memory footprint further. The project experiments with different model sizes, quantization levels, and offloading strategies to find optimal configurations for consumer hardware.",
    implementation: [
      "Model loading with AutoModelForCausalLM from Hugging Face",
      "AirLLM wrapper for layer-wise inference",
      "Quantization config: load_in_4bit, load_in_8bit",
      "Device map: auto/balanced for multi-GPU or CPU offload",
      "Benchmarking: tokens/sec, VRAM usage, latency",
      "Comparison across model families: Llama, Mistral, Qwen, etc.",
    ],
    challenges: [
      "Inference latency increases significantly with CPU offloading",
      "Quantization can degrade model quality, especially for reasoning",
      "Layer-wise loading introduces synchronization overhead",
      "Limited support for certain model architectures",
    ],
    technologies: [
      "Python",
      "AirLLM",
      "LLM Inference",
      "Quantization",
      "GPU Optimization",
      "Hugging Face",
      "bitsandbytes",
      "Transformers",
    ],
    github: "https://github.com/AmirSmati/AirLLM_experiment",
    mermaidDiagrams: [] as const,
  },
  "dalandai": {
    title: "DalandAI",
    subtitle: "LLM Infrastructure Platform",
    overview:
      "DalandAI is a large-scale Python platform for LLM infrastructure and orchestration, featuring Docker containerization, multi-model management, and advanced routing capabilities for production LLM workloads. The codebase (~292KB Python + Dockerfile) provides a foundation for building scalable LLM serving infrastructure with support for multiple model providers, load balancing, and monitoring.",
    problem:
      "Production LLM deployments face challenges: model lifecycle management, request routing across providers, cost optimization, observability, and scaling. Existing solutions (LiteLLM, vLLM, TGI) address subsets but lack unified orchestration for heterogeneous model fleets.",
    architecture: [
      "Multi-model registry with versioning and metadata",
      "Request router: intelligent routing based on model capabilities, cost, latency",
      "Load balancer: distributes requests across model replicas",
      "Docker containerization for consistent deployment",
      "Health checks and automatic failover",
      "Metrics collection: latency, throughput, error rates, token usage",
      "Configuration-driven model deployment (YAML/JSON)",
      "API gateway with authentication and rate limiting",
    ],
    technicalApproach:
      "DalandAI adopts a microservices architecture where each model runs in its own container. A central router directs requests based on configurable policies (cost-optimized, latency-optimized, capability-matched). The platform manages model lifecycle (pull, warm-up, scale, retire) and provides observability hooks for monitoring production workloads.",
    implementation: [
      "Docker Compose for local development and testing",
      "Model registry with capability tags (chat, code, embed, vision)",
      "Router: rule-based + ML-based routing strategies",
      "Load balancer: round-robin, least-connections, weighted",
      "Prometheus/Grafana integration for metrics",
      "Structured logging with correlation IDs",
      "Graceful shutdown and rolling updates",
    ],
    challenges: [
      "Cold start latency for large models in containers",
      "Routing logic complexity with heterogeneous model capabilities",
      "Stateful vs stateless model serving trade-offs",
      "Cost attribution across shared infrastructure",
    ],
    technologies: [
      "Python",
      "Docker",
      "LLM Infrastructure",
      "Model Orchestration",
      "Production",
      "Prometheus",
      "Grafana",
      "Microservices",
    ],
    github: "https://github.com/AmirSmati/DalandAI",
    mermaidDiagrams: [] as const,
  },
  "pfe-final": {
    title: "BH Bank Access Management Platform (PFE_Final)",
    subtitle: "Enterprise Security Platform",
    overview:
      "Final-year project (PFE) at BH Bank: a comprehensive internal platform managing application access rights across 1,400 applications. The system implements user and application management, authentication, role/profile assignment, access-request workflows, and integrates an AI-supported assistant (AudiTron) to help administrators, audit agents, and the security chief interact with auditing information and operational tools. Built with TypeScript, PostgreSQL, and PL/pgSQL. Private repository.",
    problem:
      "Large financial institutions manage thousands of applications with complex access control requirements. Manual permission management is error-prone, slow, and lacks auditability. The bank needed a centralized platform to digitize permission management, automate approval workflows, and provide AI-assisted auditing capabilities.",
    architecture: [
      "User management: CRUD, authentication, session management",
      "Application registry: 1,400+ applications with metadata",
      "Role/Profile system: RBAC with hierarchical profiles",
      "Access request workflows: submission, approval, provisioning, revocation",
      "Audit trail: comprehensive logging of all access changes",
      "AI Auditing Assistant (AudiTron): natural-language audit queries",
      "MCP/MCO integration: privilege-gated data actions",
      "PostgreSQL with PL/pgSQL for complex business logic",
      "TypeScript frontend with React/Next.js",
    ],
    technicalApproach:
      "The platform uses a centralized PostgreSQL database with PL/pgSQL functions for access control logic, ensuring atomicity and consistency. The TypeScript frontend provides admin dashboards for user/app management, request processing, and audit reporting. The AudiTron AI assistant is integrated via MCP/MCO, allowing auditors to query access data naturally while enforcing strict RBAC/ABAC boundaries.",
    implementation: [
      "Database schema: users, applications, roles, profiles, permissions, requests",
      "PL/pgSQL functions: grant_access, revoke_access, check_permission, audit_trail",
      "Authentication: JWT-based with refresh tokens",
      "Access request workflow: multi-level approval with SLA tracking",
      "Admin dashboard: user search, app catalog, role designer, audit viewer",
      "AudiTron integration: MCP layer for intent classification, MCO for execution",
      "Audit logging: tamper-evident logs with user, timestamp, operation, params",
      "Automated provisioning: SCIM/AD integration for user sync",
    ],
    challenges: [
      "Managing 1,400 applications with diverse access models",
      "Ensuring zero-downtime migrations for production database",
      "Balancing AI assistant capabilities with strict security boundaries",
      "Performance optimization for complex permission queries",
      "Compliance with financial regulations (audit trails, data retention)",
    ],
    technologies: [
      "TypeScript",
      "PostgreSQL",
      "PL/pgSQL",
      "RBAC",
      "ABAC",
      "AI Assistant",
      "Enterprise",
      "MCP",
      "MCO",
      "Private Repo",
    ],
    private: true,
    mermaidDiagrams: [] as const,
  },
} as const;