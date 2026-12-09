export const research = [
  {
    id: "auditron",
    title: "AudiTron: Access Auditing with Natural Language",
    description:
      "Research on a secure AI-orchestrated auditing architecture implementing privilege-gated data actions and function-scoped control. Layers MCP and MCO over an LLM for natural auditor–AI interaction with strict privilege verification. Evaluation: 3-7× audit time reduction (45-70min → 10-15min), 95-100% accuracy across complexity. Accepted at ICAART 2026.",
    topics: [
      "Access auditing",
      "Natural language interfaces",
      "RBAC/ABAC",
      "MCP/MCO",
      "Permission-aware retrieval",
      "ICAART 2026",
      "Secure AI Architecture",
    ],
    href: "/research/auditron",
    mermaidDiagrams: [] as const,
  },
  {
    id: "ocuilra",
    title: "Ocuilra: Decider LLMs & LLMLingua Pipeline",
    description:
      "A practical introduction to Strands Decider (decision models for structured choices) and LLMLingua (prompt compression via token-importance estimation). Proposes a type-aware context compaction pipeline: generative LLM semantic chunking → Strands Decider classification into 5 knowledge types (Constraint, Procedural, Belief, Preference, Episodic) → type-aware preservation → LLMLingua compression → prompt reconstruction. Includes evaluation framework for segmentation quality, classification accuracy, constraint preservation, and downstream task performance.",
    topics: [
      "Strands Decider",
      "LLMLingua",
      "Context Compaction",
      "Prompt Compression",
      "Knowledge Types",
      "Decider LLMs",
      "Agent Memory",
    ],
    href: "/research/ocuilra",
    mermaidDiagrams: [] as const,
  },
] as const;

export const researchDetails = {
  "auditron": {
    title: "AudiTron: Access Auditing with Natural Language",
    overview:
      "AUDITRON is a secure AI-orchestrated auditing architecture implementing privilege-gated data actions and function-scoped control, presented at ICAART 2026 (18th International Conference on Agents and Artificial Intelligence). It layers a Model Context Protocol (MCP) and a Model Context Operator (MCO) over an LLM to enable natural auditor–AI interaction while enforcing strict privilege verification and routing all read/write operations through secure API functions. The design emphasizes intent classification, conflict checking, and evidence extraction from diverse data artifacts (CSV exports, PDF logs) without granting the LLM direct database visibility. By isolating model reasoning from execution and binding every possible action to explicit, auditable capabilities, AUDITRON accelerates audit tasks without compromising data integrity or governance guarantees.",
    keyAreas: [
      "LLM Isolation: Intent classification only, no data access, no direct API calls",
      "MCP Layer: Privilege verification (RBAC/ABAC), tool selection, denial logging",
      "MCO Layer: Authorized task execution, response formatting (JSON + human-readable)",
      "Secure APIs: Parameterized DB access, CSV/PDF parsers with privilege checks",
      "Audit Logging: Tamper-evident logging of all actions (authorized and denied)",
      "Four Roles: Explicit capability boundaries (read-only vs read-write-delete)",
      "Evaluation: 3-7× time reduction, 95-100% accuracy, privilege enforcement validation",
    ],
    significance:
      "Access auditing in regulated environments (finance, telecom, public administration) remains manual and fragmented. AUDITRON demonstrates that strict LLM isolation combined with role-based privilege enforcement can safely automate audit workflows while maintaining compliance. The architecture avoids RAG's secondary vector databases and plugin systems' brittle ACLs, instead using the operational database directly with server-side enforcement.",
    mermaidDiagrams: [
      {
        title: "AUDITRON High-Level Architecture (Figure 1)",
        code: `flowchart TD
    User[Auditor: Natural Language Query] --> LLM[LLM Layer: Intent Classification + Parameter Extraction]
    LLM --> MCP[MCP Layer: Privilege Verification + Tool Selection]
    MCP -->|Authorized| MCO[MCO Layer: Execute Task + Format Response]
    MCP -->|Denied| Denial[Return Access Denied + Log DENIED]
    MCO --> APIs[Secure APIs / Toolbox: DB Ops, CSV/PDF Extraction]
    APIs --> DB[(Operational Database)]
    MCO --> Log[Audit Logging: Tamper-Evident Record]
    Denial --> Log

    style LLM fill:#ff9966,stroke:#333,stroke-width:2px
    style MCP fill:#6699ff,stroke:#333,stroke-width:2px
    style MCO fill:#99ff66,stroke:#333,stroke-width:2px
    style Log fill:#ff99ff,stroke:#333,stroke-width:2px
    style DB fill:#ffff99,stroke:#333,stroke-width:2px`,
      },
      {
        title: "AUDITRON Workflow - Algorithm 1 (Pseudo-code)",
        code: `flowchart TD
    Start([Initialize System Components]) --> Query[Auditor Submits Query]
    Query --> Parse[LLM Parses Query → Intent + Params]
    Parse --> Check{Intent == General?}
    Check -->|Yes| GenAnswer[LLM Generates Answer]
    Check -->|No| Extract[Extract Parameters]
    Extract --> Verify{MCP Verifies Privileges?}
    Verify -->|False| Deny[Log DENIED + Return Access Denied]
    Verify -->|True| Execute[MCO Executes Authorized Task]
    Execute --> LogExec[Log EXECUTED with Params]
    Execute --> Format[Format Response: JSON + Human-Readable]
    GenAnswer --> Return[Return Structured Response]
    Deny --> Return
    LogExec --> Return
    Format --> Return
    Return --> End([Structured Response + Audit Trail])`,
      },
      {
        title: "Audit Completion Time Comparison (Figure 2)",
        code: `%% Bar chart: Manual vs AUDITRON
%% Manual: 45-70 min (avg 57.5) | AUDITRON: 10-15 min (avg 12.5) | 3-7x reduction
xychart-beta
    title "Audit Completion Time: Manual vs AUDITRON"
    x-axis ["Manual Auditors", "AUDITRON-assisted"]
    y-axis "Time (minutes)" 0 --> 80
    bar [57.5, 12.5]`,
        chart: {
          type: "bar" as const,
          data: [
            { name: "Manual Auditors", value: 57.5 },
            { name: "AUDITRON-assisted", value: 12.5 },
          ],
          xKey: "name",
          yKey: "value",
          color: "#3b82f6",
          subtitle: "3-7× reduction in audit completion time",
        } as const,
      },
      {
        title: "Accuracy Across Task Complexity (Figure 3)",
        code: `%% Line chart: Accuracy vs Complexity (1=Low, 9=High)
%% Accuracy maintained at 95-100% across all complexity levels
xychart-beta
    title "AUDITRON Accuracy Across Task Complexity"
    x-axis [1, 2, 3, 4, 5, 6, 7, 8, 9]
    y-axis "Accuracy (%)" 80 --> 100
    line [99, 98, 98, 97, 96, 95, 95, 95, 95]`,
        chart: {
          type: "line" as const,
          data: [
            { name: 1, value: 99 },
            { name: 2, value: 98 },
            { name: 3, value: 98 },
            { name: 4, value: 97 },
            { name: 5, value: 96 },
            { name: 6, value: 95 },
            { name: 7, value: 95 },
            { name: 8, value: 95 },
            { name: 9, value: 95 },
          ],
          xKey: "name",
          yKey: "value",
          color: "#8b5cf6",
          yMin: 80,
          yMax: 100,
          subtitle: "Accuracy maintained at 95-100% across all complexity levels",
        } as const,
      },
      {
        title: "Security Design - Threat Mitigation",
        code: `graph TD
    Threat[LLM Security Threats] --> Inject[Prompt Injection]
    Threat --> Access[Unauthorized Data Access]
    Threat --> Escalate[Privilege Escalation]

    Inject --> Mitigation1[LLM Output Treated as Untrusted\nAccess Control Re-validates Every Operation]
    Access --> Mitigation2[LLM Cannot Query DB Directly\nAll Retrieval via Access Control Checks]
    Escalate --> Mitigation3[RBAC Enforces Capability Boundaries\nRoles Cannot Exceed Defined Permissions]

    Mitigation1 --> Principle[Core Principle: Separation of Concerns]
    Mitigation2 --> Principle
    Mitigation3 --> Principle

    Principle --> LLMOnly[LLM: Intent Classification Only]
    Principle --> ACLLayer[Access Control: Independent Enforcement]
    Principle --> ExecLayer[Execution: Authorized Ops Only]
    Principle --> LogLayer[Logging: All Activity Recorded]`,
      },
    ],
  },
  "ocuilra": {
    title: "Ocuilra: Decider LLMs & LLMLingua Pipeline",
    overview:
      "A practical introduction to Strands Decider (decision models for structured choices) and LLMLingua (prompt compression via token-importance estimation). This research proposes a type-aware context compaction pipeline for long-running AI agents: a generative LLM performs semantic chunking of raw context into atomic items; Strands Decider classifies each item into one of five knowledge types (Constraint, Procedural, Belief, Preference, Episodic); a type-aware policy routes items — Constraints preserved verbatim, other types compressed via LLMLingua with type-specific budgets; finally, a reconstruction step builds the compressed prompt. The work includes an evaluation framework measuring segmentation quality, classification accuracy, constraint exact preservation, semantic preservation, compression ratio, and downstream task performance.",
    keyAreas: [
      "Strands Decider: Pointer-head architecture for fast structured decisions (choice, yes/no, score)",
      "LLMLingua: Token-importance estimation, budget control, iterative compression, distribution alignment",
      "Five Knowledge Types: Constraint (verbatim), Procedural (cautious), Belief (bounded distortion), Preference (aggressive), Episodic (task-relevant)",
      "Pipeline: Chunking → Classification → Type-aware Routing → Compression → Reconstruction",
      "Evaluation: Segmentation quality, classification accuracy, constraint preservation, semantic preservation, compression ratio, task performance, repeated-compression degradation",
      "Baselines: Original context, vanilla LLMLingua, type-aware compression, type-aware with verified labels",
    ],
    significance:
      "Long-running AI agents accumulate context that exceeds token limits and degrades performance. Existing compression (vanilla LLMLingua) treats all tokens equally, risking loss of critical constraints. This work proposes type-aware routing where the Decider's classification determines preservation policy, protecting Constraints verbatim while compressing less critical knowledge. This bridges the gap between generic prompt compression and the specific fidelity requirements of agent instructions.",
    mermaidDiagrams: [
      {
        title: "High-Level Compaction Pipeline (from Ocuilra.md)",
        code: `flowchart TD
    A[Raw Prompt or Accumulated Context] --> B[Generative LLM: Semantic Chunking]
    B --> C[Atomic Items with IDs and Original Text]
    C --> D[Strands Decider: Classify Each Item]
    D --> E{Knowledge Type}
    E -->|Constraint| F[Preserve Verbatim]
    E -->|Procedural / Belief / Preference / Episodic| G[Apply Type-Specific Compression Policy]
    G --> H[LLMLingua: Token-Level Compression]
    F --> I[Prompt Reconstruction]
    H --> I
    I --> J[Final Prompt for Coding Agent]
    J --> K[Evaluate Instruction Preservation and Task Behaviour]`,
      },
      {
        title: "Five Knowledge Types & Treatment Policy",
        code: `graph LR
    subgraph Types[Five Knowledge Types]
      C[Constraint\nRules governing agent behavior]
      P[Procedural\nHow to perform tasks]
      B[Belief\nFactual assertions]
      Pr[Preference\nSoft guidelines]
      E[Episodic\nPast events/observations]
    end

    subgraph Policy[Treatment Policy]
      CP[Preserve Verbatim\nNo LLMLingua]
      PP[Compress Cautiously\nPreserve Execution Behavior]
      BP[Bounded Semantic Distortion\nConservative Budget]
      PrP[Aggressive Compression\nMerge/Summarize]
      EP[Shorten/Omit Irrelevant\nRetain Task-Relevant]
    end

    C --> CP
    P --> PP
    B --> BP
    Pr --> PrP
    E --> EP

    style CP fill:#99ff99,stroke:#333
    style PP fill:#ffff99,stroke:#333
    style BP fill:#ffcc99,stroke:#333
    style PrP fill:#ff9999,stroke:#333
    style EP fill:#ff99cc,stroke:#333`,
      },
      {
        title: "Semantic Chunking Example",
        code: `flowchart LR
    Prompt[Raw Prompt] --> LLM[Generative LLM Extractor]
    LLM --> Items[Atomic Items with IDs]

    Items --> I1[I1: Implement login with Python/Flask]
    Items --> I2[I2: Never add deps without approval]
    Items --> I3[I3: auth.py = auth functions only]
    Items --> I4[I4: Prefer simple solutions]
    Items --> I5[I5: Run tests before finishing]

    I1 --> Decider[Strands Decider Classifier]
    I2 --> Decider
    I3 --> Decider
    I4 --> Decider
    I5 --> Decider

    Decider -->|Constraint| C1[I2: Constraint]
    Decider -->|Constraint| C2[I3: Constraint]
    Decider -->|Constraint| C3[I1: Constraint/Task]
    Decider -->|Preference| P1[I4: Preference]
    Decider -->|Procedural| Pr1[I5: Procedural]`,
      },
      {
        title: "Type-Aware Compression & Reconstruction",
        code: `flowchart TD
    Classified[Classified Items] --> Route{Route by Type}

    Route -->|Constraint| Preserve[Preserve Verbatim\nOriginal Text]
    Route -->|Procedural| CompP[LLMLingua: Conservative Budget]
    Route -->|Belief| CompB[LLMLingua: Bounded Budget]
    Route -->|Preference| CompPr[LLMLingua: Aggressive Budget]
    Route -->|Episodic| CompE[LLMLingua: Task-Relevant Only]

    Preserve --> Reconstruct[Prompt Reconstruction]
    CompP --> Reconstruct
    CompB --> Reconstruct
    CompPr --> Reconstruct
    CompE --> Reconstruct

    Reconstruct --> Final[Final Prompt]

    Final --> Structure[CRITICAL CONSTRAINTS - VERBATIM
    - Never add deps without approval
    - auth.py = auth functions only

    COMPRESSED PROJECT CONTEXT
    - Task: login with Python/Flask
    - Workflow: run tests before finish
    - Style: prefer simple solutions]`,
      },
      {
        title: "Experimental Configurations",
        code: `graph TD
    Exp[Experiment Configurations] --> C1[1. Original Context\nNo compression - Reference]
    Exp --> C2[2. Vanilla LLMLingua\nFull context, no type protection]
    Exp --> C3[3. Type-Aware Compression\nChunk → Classify → Route → Compress]
    Exp --> C4[4. Type-Aware + Verified Labels\nManual correction of chunking/classification]

    C4 --> Diag[Diagnostic: Is extraction/classification the bottleneck?]

    Metrics[Measurements] --> M1[Segmentation Quality]
    Metrics --> M2[Classification Accuracy]
    Metrics --> M3[Constraint Exact Preservation]
    Metrics --> M4[Semantic Preservation]
    Metrics --> M5[Compression Ratio]
    Metrics --> M6[Downstream Task Performance]
    Metrics --> M7[Resource Cost]
    Metrics --> M8[Repeated Compression Degradation]`,
      },
    ],
  },
} as const;