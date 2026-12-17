# PAINS.md: Engineering Bottlenecks & Limitations in LLM Systems

This document outlines the core architectural challenges, operational failure modes, and reliability bottlenecks encountered when building harness layers and integrating Large Language Models into production environments.

---

## 1. Non-Determinism & Stochastic Behavior
* **Flaky Outputs:** Identical prompts sent with `temperature = 0` can still yield variable results due to GPU parallelization artifacts, floating-point non-determinism, or silent provider-side updates.
* **Brittle Unit Testing:** Incompatibility with classic deterministic assertions (`assert actual == expected`). Requires probabilistic testing, fuzzy matching, semantic assertions, and LLM-as-a-judge patterns.
* **Silent Model Drift:** Upstream weight updates, hidden system prompt modifications, or quantization adjustments by API providers break established downstream parsing pipelines without warning.

---

## 2. Structured Output Fragility & Schema Violations
* **Malformed Payloads:** Models periodically emit invalid JSON, inject unrequested Markdown wrappers (` ```json `), truncate payloads mid-stream, or hallucinate keys outside the schema.
* **Tool & Function Calling Failures:** Supplying invalid argument types, invoking non-existent tools, or getting trapped in repeated retry loops with identical invalid tool inputs.
* **Heavy Validation Overhead:** Necessity of defensive validation pipelines (e.g., Pydantic / Zod) coupled with complex retry logic, fallback extraction, and repair loops.

---

## 3. Context Management & State Degradation
* **Attention Degradation:** The *"Lost in the Middle"* phenomenon — performance sharply degrades when retrieving facts buried within the center of massive context windows.
* **Context Bloat & Compounding Costs:** Conversational history accumulates quadratically, evicting system instructions, degrading reasoning quality, and driving up token usage per request.
* **Lossy Context Compression:** Summarization heuristics and sliding-window strategies frequently drop critical edge-case data, factual nuance, or transient system state.

---

## 4. Latency & Throughput Constraints
* **High TTFT & Token Generation Latency:** Extended Time-to-First-Token and slow generation speeds make synchronous request-response loops unviable for real-time UX, enforcing streaming architectures (SSE / WebSockets).
* **Cascading Latency in Agentic Workflows:** Multi-step pipelines requiring chained tool calls and intermediate reasoning passes accumulate significant delays (10–30+ seconds).
* **Rate Limits & Concurrency Bottlenecks:** Restrictive Tokens-Per-Minute (TPM) and Requests-Per-Minute (RPM) thresholds mandate distributed queuing, load balancing across credentials, and exponential backoff mechanisms.

---

## 5. Tokenomics & Cost Predictability
* **Non-Linear Cost Scaling:** Dynamic reasoning traces, recursive tool loops, and fluctuating conversation lengths make per-user cost forecasting difficult.
* **Expensive Failure States:** Failed, stuck, or truncated requests incur identical token billing as successful generations.
* **Routing Trade-Offs:** Managing latency, cost, and capability balance through dynamic Model Routing (e.g., small fast models for routing/classification vs. frontier models for synthesis).

---

## 6. Security Vulnerabilities & Guardrails
* **Direct & Indirect Prompt Injection:** Untrusted user input or scraped external content overriding core system constraints and hijacking execution flow.
* **System Prompt & Data Leakage:** Accidental exposure of private reasoning prompts, system metadata, internal schemas, or sensitive runtime tokens.
* **Jailbreaking:** Evasion of safety policies and system boundaries via contextual framing, adversarial payloads, or roleplay encoding.

---

## 7. Evaluation & Observability Gaps
* **Subjective Ground Truth:** Quantifying qualitative metrics like tone, relevance, conciseness, and creativity lacks standard absolute scoring.
* **LLM-as-a-Judge Biases:** Automated LLM evaluators exhibit systematic biases, including *position bias* (favoring the first choice), *verbosity bias* (favoring longer outputs), and *self-enhancement bias*.
* **Black-Box Debugging:** Lack of deterministic execution traces requires specialized observability stacks (e.g., OpenTelemetry, Langfuse) to reconstruct reasoning trajectories and trace failure causes.