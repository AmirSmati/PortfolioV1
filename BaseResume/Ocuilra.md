# Decider LLMs & LLMLingua: A Practical Introduction

## 1. Decider LLMs — Models that make decisions instead of generating long answers

### What is a Decider LLM?

A traditional Large Language Model (LLM) generates text token by token. You give it a prompt, and it produces a response that could be an explanation, a piece of code, or a long analysis.

A **Decider LLM** is designed for a different job: making a specific decision from a set of available options.

Instead of prompting a full LLM to explain which tool an AI agent should use, a decider can directly select the appropriate tool.

Think of the difference this way:

- **Traditional LLM:** Generates a response, potentially including a detailed explanation and recommendation.
- **Decider LLM:** Selects an option or returns a score for a predefined decision.

A decision model can also answer yes/no questions or assign scores using a predefined scale.

### What is Strands Decider?

[Strands Decider — official repository](https://github.com/strands-labs/strands-decider)

Strands Decider is an implementation of this idea, designed for decisions inside AI-agent workflows.

Its architecture uses a pretrained language-model backbone with a specialized scoring component called a *pointer head*. Rather than generating an answer through a token-by-token decoding loop, it scores the available options in a forward pass.

The model supports different types of decisions, including:

- **Yes/no:** Is this tool call appropriate?
- **Choice:** Which category or action should be selected?
- **Score:** How well does this output satisfy a given criterion?

The choices can be supplied at inference time, allowing an application to define its own categories or decision options.

### How is it used?

Potential applications include:

- **Tool selection:** Decide whether an agent should read a file, run a test, or search for information.
- **Model routing:** Decide whether a task requires a powerful model or can be handled by a smaller one.
- **Classification:** Assign an instruction to a predefined category.
- **Guardrails:** Check whether a proposed tool call satisfies a policy.
- **Evaluation:** Score an output against a rubric or assess whether an answer is adequate.

The main benefit is that repeated, bounded decisions can be made without invoking a full text-generation process every time.

### How could we use it in our project?

We are investigating how to preserve project instructions and other useful context while reducing the number of tokens supplied to a coding agent.

Our proposed primary use for Strands Decider is **classifying extracted knowledge items into the five categories used in _The Compaction Cliff in Long-Running AI Agent Memory_**.

For example, a general-purpose LLM first extracts this item from a prompt:

> Never introduce external dependencies without approval.

The Decider then selects one category from the predefined set:

- Constraint
- Procedural
- Belief
- Preference
- Episodic

In this example, the expected category is **Constraint**. The category determines how the item will be treated by the compression pipeline.

This is a proposed use that needs to be tested. We must measure whether the Decider assigns the categories correctly on our coding-related data; its output should not be treated as ground truth automatically.

A secondary possible use is evaluating whether important requirements survived compression. That is a separate evaluation role, not the main classification step in the proposed pipeline.

### Limitations

- A decision can be wrong, even when its confidence is high.
- The model needs clearly defined choices or a scoring scale.
- Speed does not automatically translate into better overall agent performance.
- A model trained for general decision-making may not reliably classify our specific coding instructions without validation.
- The Decider selects among the categories we provide. It does not itself split a paragraph into atomic items or rewrite compressed text.

**Key takeaway:** A Decider LLM is useful when an agent needs to make many bounded, structured decisions quickly. In our proposed design, it classifies knowledge items; a separate compression method acts on those items.

---

## 2. LLMLingua — Compressing prompts while preserving useful information

### Why do we need prompt compression?

An AI agent accumulates context as it works. This can include:

- User instructions and project requirements.
- Notes about architecture and coding conventions.
- Previous decisions and findings.
- Tool results, errors, and test output.

As the context grows, more tokens must be processed by the model. This can increase cost and latency, and important information can become harder for the model to use effectively.

Prompt compression aims to reduce the amount of text supplied to the model while preserving the information needed to complete the task.

### What is LLMLingua?

[LLMLingua — original paper](https://arxiv.org/abs/2310.05736)  
[Microsoft's implementation](https://github.com/microsoft/LLMLingua)

LLMLingua is a prompt-compression method introduced by researchers at Microsoft.

A crucial distinction: **LLMLingua does not simply ask a smaller LLM to summarize the prompt.** It uses a smaller language model to estimate which parts of the input are less important, then removes selected tokens to create a shorter prompt.

Its method includes:

1. **Token-importance estimation:** Estimate which tokens contribute less useful information.
2. **Budget control:** Allocate different compression levels to different parts of the prompt.
3. **Iterative compression:** Account for relationships between tokens rather than treating every token independently.
4. **Distribution alignment:** Help the smaller compression model better approximate the target LLM's understanding of the text.

The resulting compressed prompt may look less natural to a human reader. Its purpose is not to produce elegant prose; it is to remain useful to the target LLM.

### Simple example

Suppose an agent has accumulated these project notes:

> The application must use Python exclusively. Never add external dependencies without approval. Authentication is implemented in `auth.py`. Run `pytest tests/` before considering a change complete. The project prefers minimal modifications.

A compression method attempts to remove less useful tokens while preserving the restrictions and facts the agent needs. The exact compressed output depends on the input, model, and compression settings.

### What did the research show?

The original LLMLingua paper reports compression ratios of up to 20× with little performance loss on its evaluated tasks.

That result demonstrates the potential of prompt compression, but it should not be interpreted as a guarantee of 20× compression with no performance loss for coding-agent context. We need to test that separately.

### What is LongLLMLingua?

[LongLLMLingua — paper](https://arxiv.org/abs/2310.06839)

LongLLMLingua extends the approach for long-context scenarios. It considers the current question when deciding which information is important and also addresses the ordering of information in the prompt.

For example, if the agent's current goal is to fix a failing authentication test, information relevant to authentication and that test should receive more attention than unrelated project history.

This makes it particularly interesting for agent workflows, where the usefulness of a piece of information depends partly on the agent's current objective.

### How could we use LLMLingua in our project?

Our focus is on preserving **project instructions and architectural notes**, rather than compressing source code itself.

Examples include:

- “Use Python only.”
- “Only use `for` loops.”
- “The file `file.py` contains logging and authentication functions only.”
- “Do not introduce external dependencies without approval.”

In our proposed design, LLMLingua is applied **after** the context has been split into items and classified. It compresses the eligible items, while constraints are kept out of the token-removal stage so that their original wording can be retained verbatim.

LLMLingua itself does not know which items are Constraints, Procedural, Beliefs, Preferences, or Episodic memories. Our pipeline must route the items and set suitable compression budgets before calling it. The classification and retention policy are therefore supplied by our system, not automatically by LLMLingua.

We can test whether the coding agent still interprets the instructions correctly after one compression event and after repeated compression events.

The central question is:

> Can type-aware routing reduce prompt tokens while preserving constraints exactly and retaining enough information from the other knowledge types for the coding task?

### Limitations

- Important details may be removed even if they appear linguistically unimportant.
- Exact commands, file paths, negations, and strict requirements can be damaged by aggressive compression.
- Repeated compression could cause cumulative information loss; this is a hypothesis that needs testing in our setting.
- Compression may be less effective on inputs or tasks that differ from those used in the original evaluations.
- The smaller model and compression process introduce their own runtime and resource costs.
- LLMLingua does not enforce our five-type preservation rules by itself. We must protect constraints and control the compression budget for the other types in the surrounding pipeline.

**Key takeaway:** LLMLingua reduces prompt length by removing selected tokens. In our design, it is the compression component, while the Decider's classifications determine which content is protected and which content is eligible for compression.

---

## 3. How Decider and LLMLingua work together in our proposed pipeline

The two methods solve different problems:

- **A generative LLM performs semantic chunking:** It splits the raw prompt or context into independently meaningful items and assigns each item an ID.
- **Strands Decider performs classification:** It assigns each item to one of the five knowledge types.
- **A type-aware policy controls preservation:** Constraint items are retained verbatim. The other types are handled according to their different fidelity requirements and compression budgets.
- **LLMLingua performs token compression:** It removes selected tokens from eligible content.
- **A reconstruction step builds the final prompt:** It combines the original constraints with the compressed representation of the remaining items.

### The five knowledge types and their treatment

The categories are not simply five fixed levels of general importance. They describe different kinds of knowledge and the degree of fidelity that should be maintained.

| Knowledge type | Meaning in the framework | Proposed treatment in our pipeline |
|---|---|---|
| **Constraint** | A rule that governs what the agent may or must do | Preserve the original item verbatim; do not pass it through LLMLingua token removal. |
| **Procedural** | Information about how to perform a task | Preserve the execution behaviour. Compress cautiously; do not change steps or conditions in a way that changes what the agent does. |
| **Belief** | A factual assertion about the world or project | Allow only bounded semantic distortion; use a more conservative compression budget than for soft preferences. |
| **Preference** | A soft guideline about how the agent should work | Can be summarised or merged where meaning remains useful; potentially allow stronger compression. |
| **Episodic** | A record of a past event or observation | Can be shortened, collapsed, or omitted when it is not relevant to the current task. |

The exact compression budgets and retention thresholds are experimental parameters. The table describes the proposed policy, not a guarantee that LLMLingua will automatically respect each type's fidelity requirement.

### Step 1 — Semantic chunking with a generative LLM

The raw prompt or accumulated context is sent to a general-purpose generative LLM. Its job is to split the text into **atomic, independently meaningful items**. Each item receives a unique ID and retains its original wording.

For example, consider this prompt:

> Implement a login system using Python and Flask. Never introduce new dependencies without asking me first. The `auth.py` file should contain authentication-related functions only. I prefer simple solutions over complicated abstractions. Run the tests before finishing.

The extractor could produce:

```json
[
  {
    "id": "I1",
    "text": "Implement a login system using Python and Flask."
  },
  {
    "id": "I2",
    "text": "Never introduce new dependencies without asking me first."
  },
  {
    "id": "I3",
    "text": "The `auth.py` file should contain authentication-related functions only."
  },
  {
    "id": "I4",
    "text": "I prefer simple solutions over complicated abstractions."
  },
  {
    "id": "I5",
    "text": "Run the tests before finishing."
  }
]
```

This is an illustrative extraction, not a fixed output. The extractor must avoid changing meaning, dropping negations, separating conditions from the rules they qualify, or inventing information. Where useful, the system should also retain a link to the source text or its character/token span so that the original item can be recovered.

### Step 2 — Classification with Strands Decider

Each extracted item is presented to Strands Decider with the same five available categories:

1. Constraint
2. Procedural
3. Belief
4. Preference
5. Episodic

For the example above, an expected classification might be:

| ID | Item | Expected type |
|---|---|---|
| I1 | Implement a login system using Python and Flask. | Constraint / task requirement, depending on the agreed annotation rules |
| I2 | Never introduce new dependencies without asking me first. | Constraint |
| I3 | `auth.py` should contain authentication-related functions only. | Constraint |
| I4 | Prefer simple solutions over complicated abstractions. | Preference |
| I5 | Run the tests before finishing. | Procedural |

The classification guidelines must define how to handle goals and task descriptions. The five-type taxonomy does not necessarily provide a separate Goal category, so we should decide in advance whether a goal is represented as a Constraint, a Procedural item, or handled separately. We should not leave this decision to inconsistent interpretation during the experiment.

The Decider's classification is a decision, not a verified fact. We should validate its accuracy against manually labelled examples.

### Step 3 — Type-aware preservation and LLMLingua compression

After classification, the system routes the items according to their type:

- **Constraints:** Preserve their original text exactly, including negations, conditions, file paths, commands, and wording. Keep them outside the LLMLingua compression input.
- **Procedural items:** Compress conservatively, and only when the required execution behaviour remains intact.
- **Beliefs:** Apply a controlled compression budget that limits factual or semantic distortion.
- **Preferences:** Allow more aggressive compression or merging when the useful preference is retained.
- **Episodic items:** Shorten or omit items that are not needed for the current task; retain relevant episodes when they provide useful context.

LLMLingua can be run on the eligible item groups or on a combined input with clearly separated sections and an allocated budget for each section. The surrounding system determines the budgets and routes the items. LLMLingua then performs token-level compression within the text it receives.

An important distinction: **the Decider's type label does not automatically tell us the relative importance of every item within that type.** For an initial implementation, we can define conservative, type-specific compression settings. A later experiment could add an importance score or task-relevance decision, but that should be treated as an additional mechanism and evaluated separately.

### Step 4 — Reconstruct the final prompt

The system builds a new prompt from:

1. The original Constraint items, preserved verbatim.
2. The compressed Procedural, Belief, Preference, and relevant Episodic items.
3. Any necessary headings or item identifiers that make the structure clear to the coding agent.

For example, the reconstructed prompt might have this structure:

```text
CRITICAL CONSTRAINTS — PRESERVED VERBATIM
- Never introduce new dependencies without asking me first.
- The `auth.py` file should contain authentication-related functions only.

COMPRESSED PROJECT CONTEXT
- Task: implement login using Python and Flask.
- Workflow: run tests before finishing.
- Style preference: favour simple solutions over complex abstractions.
```

The example illustrates the structure only. In an implementation, the constraint lines must be copied from their original items without rewriting. The remaining lines are illustrative compressed content; LLMLingua's actual output may look less natural.

### High-level workflow

```mermaid
flowchart TD
    A[Raw prompt or accumulated context] --> B[Generative LLM: semantic chunking]
    B --> C[Atomic items with IDs and original text]
    C --> D[Strands Decider: classify each item]
    D --> E{Knowledge type}
    E -->|Constraint| F[Preserve verbatim]
    E -->|Procedural / Belief / Preference / Episodic| G[Apply type-specific compression policy]
    G --> H[LLMLingua: token-level compression]
    F --> I[Prompt reconstruction]
    H --> I
    I --> J[Final prompt for the coding agent]
    J --> K[Evaluate instruction preservation and task behaviour]
```

### Safeguards and open design questions

The pipeline introduces possible errors at multiple stages, not only during token compression:

- **Chunking errors:** The extractor may omit an instruction, split a condition from its rule, or change the original meaning.
- **Classification errors:** The Decider may assign an item to the wrong knowledge type, which could expose it to an unsuitable compression policy.
- **Compression errors:** LLMLingua may remove a token that is important to the meaning or execution of an item.
- **Reconstruction errors:** The final prompt may omit an item, duplicate it, or make the relationship between sections unclear.

For this reason, keep the original prompt and item texts as a reference during experiments. Initially, evaluate each stage separately. In particular, verify that every extracted item can be traced to the source and that every Constraint in the final prompt is identical to its original text.

Some design decisions still need to be fixed before implementation:

- How will compound or ambiguous instructions be segmented?
- How will task goals be represented within or alongside the five categories?
- What compression budgets will be used for each non-Constraint category?
- Will compression be run separately for each type or on grouped text with per-section budgets?
- How will relevant Episodic items be distinguished from irrelevant history?
- What happens when the extractor or Decider is uncertain?

For the first prototype, keep the policy simple and deterministic: classify items, preserve Constraints verbatim, apply conservative settings to Procedural and Belief items, and allow stronger compression or omission for Preferences and irrelevant Episodic items. Then measure the results before adding more sophisticated importance scoring.

---

## 4. How are they different?

| Aspect | Generative LLM | Strands Decider | LLMLingua |
|---|---|---|---|
| Main purpose | Generate or transform text | Make a structured decision | Reduce prompt length |
| Input | Raw prompt or text plus an instruction | State, question, and available choices or scoring scale | Text or prompt to compress |
| Output | Extracted items or other generated text | A choice, probability distribution, or score | A shorter prompt |
| Potential role in our research | Split context into semantic items | Classify items into knowledge types | Compress eligible items at the token level |
| Main risk | Omitting or changing meaning during extraction | Incorrect classification | Removing information needed by the agent |

---

## 5. What should we test?

A useful initial experiment should isolate the contribution of type-aware routing. Use the same source prompts, target coding tasks, target model, and evaluation questions for each condition.

### Suggested configurations

1. **Original context:** No compression; this is the task-performance reference.
2. **Vanilla LLMLingua:** Apply LLMLingua to the entire context without knowledge-type protection.
3. **Type-aware compression:** Extract items, classify them, preserve Constraints verbatim, and compress the other categories under type-specific settings.
4. **Type-aware compression with verified labels:** Repeat the proposed method using manually corrected item boundaries and categories. This helps distinguish errors caused by extraction/classification from errors caused by compression itself.

The fourth condition is especially useful during development. It is an experimental diagnostic: if performance improves substantially with corrected labels, the extraction or classification stage may be the bottleneck.

### Useful measurements

- **Segmentation quality:** Did the extractor identify all meaningful items without splitting or combining them incorrectly?
- **Classification accuracy:** How often did the Decider assign the correct knowledge type compared with human labels?
- **Constraint exact preservation:** Are all original Constraint items present word for word in the reconstructed prompt?
- **Semantic preservation:** Do Procedural and Belief items retain the required meaning and behaviour?
- **Preference and Episodic retention:** Was useful information retained, and was irrelevant information safely shortened or removed?
- **Compression ratio:** How much shorter is the final prompt compared with the original?
- **Downstream task performance:** Does the coding agent still follow the instructions and complete the same task correctly?
- **Resource cost:** How many tokens, model calls, latency, and compute resources does each stage require?
- **Repeated-compression degradation:** Does preservation decline after multiple compaction cycles?

Do not rely only on the Decider to judge its own classification or the success of compression. Use manually labelled items and independent task-level checks as references. The Decider's reliability is itself something to measure.

### Baselines and interpretation

The key comparison is **vanilla LLMLingua versus type-aware LLMLingua**. If the type-aware method preserves more critical constraints at a similar compression ratio, that supports the value of the classification and routing stages. If it preserves constraints but produces little token reduction, the compression budgets or item segmentation may need adjustment.

The goal is not simply to achieve the highest compression ratio. It is to reduce tokens while maintaining the information and behaviour required by the coding task.

---

## 6. Essential references

1. **Strands Decider:** [Official GitHub repository](https://github.com/strands-labs/strands-decider)
2. **LLMLingua:** [Original paper, EMNLP 2023](https://arxiv.org/abs/2310.05736)
3. **LongLLMLingua:** [Original paper, ACL 2024](https://arxiv.org/abs/2310.06839)
4. **The Compaction Cliff in Long-Running AI Agent Memory:** [arXiv paper](https://arxiv.org/abs/2608.22752)

These resources provide the basis for the proposed design. The next priority should be to implement a small end-to-end prototype and evaluate each stage, rather than expanding the reading list before testing the approach.

## 7. Declaration of AI usage
Ai was used in this work as a way to search for relevant research papers, and provide examples. as well as fixing typos and refining wording
