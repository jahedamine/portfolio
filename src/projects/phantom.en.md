---
title: Phantom
tagline: Real-time AI copilot for call center agents
summary: During a call, Phantom listens to the conversation and shows the agent the right procedure at the right moment, then prepares the end-of-call summary. 100% local, no data sent to the cloud, built for Moroccan call centers.
order: 1
featured: true
cover: /images/projects/phantom/cover.png
stack: [Python, FastAPI, WebSocket, RAG, ChromaDB, Ollama, Qwen2.5, Multilingual embeddings, pytest]
results:
  - { value: "100%", label: "local: no call data ever leaves the center's server" }
  - { value: "1–2 s", label: "measured latency to display advice (CPU prototype, 1 agent)" }
  - { value: "100/100", label: "simulated simultaneous calls handled with no error (LLM simulated at 1.2 s)" }
  - { value: "189", label: "automated tests, clean linter (Phantom Pro v1.2)" }
  - { value: "5", label: "independent business modules" }
links: []
---

## The problem

A call center agent has to listen to the customer, find the right procedure in a knowledge base that is often huge, and stay friendly, all live. The result: time lost searching, procedure mistakes, new agents who take long to train, and rushed record keeping at the end of calls.

## The solution

**Phantom** is a copilot that runs during the call. It transcribes the conversation, understands the customer's situation (cancellation, connection issue, sales request…) and instantly displays the relevant procedure, with the key phrases to use. At the end of the call, it prepares a summary to ease record keeping.

The starting decision was clear: **everything runs locally**. In a call center, conversations are sensitive. Phantom is designed to be installed on the center's own server, with a simple launch link on each agent's workstation.

## How it works

1. The agent's microphone is transcribed continuously (Chrome's Web Speech API in the current version, with a switch to Faster-Whisper on GPU planned).
2. The text reaches the server in real time through a **WebSocket**.
3. The **RAG** service retrieves the closest procedure passages using multilingual embeddings and **ChromaDB**.
4. A local LLM (**Qwen2.5 through Ollama**) rewrites a short, actionable piece of advice. A no-generation fallback mode returns the right passage directly if the LLM fails or is slow.
5. The agent rates the suggestion (helpful / not helpful): this feedback is used to improve the system.

## The end-of-call summary

- **Conversation in memory**: the customer's and the agent's words stay in RAM during the call, never on disk.
- **Two deliveries**: when the call ends, a rule-based summary is sent immediately to the agent and to the database. A version written by the LLM (need, what the agent actually did, two-sentence summary) then replaces it; if the LLM fails, the rule-based version stays.
- **Separate LLM queue**: summaries have their own queue, so a spike of hang-ups doesn't slow down live suggestions.
- **Privacy**: the stored text is limited to the need, the solution and the summary, with personal data masked, and never the customer's name.

## Key technical choices

- **Modular architecture**: each business service (sales, retention, callback, transfer, new request) is a self-contained module with its own handler, workflow and states. Phantom can be adapted to a center's structure without touching the rest.
- **Markdown section-aware chunking**: procedures are split by their structure, not at a fixed size, which improves retrieval relevance.
- **Fallback mode**: better to return the right document directly than to leave the agent without an answer.
- **Automated tests**: pytest tests check, among other things, that retrieval returns the right document (for example *cancellation* → cancellation procedure).

## Hardening

A first technical audit fixed 8 issues: errors in the RAG query logic, unsuitable chunking, instability in the fallback mode, phrase contamination in the retention workflow. Version v1.2 goes further, following an end-to-end review (from telephony connection to the final summary):

- inactive calls are finalised (summary, database, CRM queue) before their state is released, so no summary is lost if the end-of-call event never arrives;
- authentication failures are counted per IP **and** per token: stale browser tabs no longer lock out a valid agent;
- capacity goes from 50 to 150 simultaneous calls, and any rejection is logged and counted;
- sending to the CRM is idempotent (a call cannot be created twice);
- the "customer declines the offer" decision is only inferred when an offer is in progress;
- a load bench replays the real production path.

## In the field

Sales brochure, pricing presentation, pilot agreement draft, and direct prospecting in Casablanca call centers. A demo to a call center manager got a positive response.

## Measurements and limits (full transparency)

- The 1 to 2 second latency was measured on a **personal computer's CPU**, with a 4-bit quantised Qwen2.5 1.5B model, **for a single agent at a time**.
- The 100-simultaneous-call test uses an **LLM simulated at 1.2 s**: it validates the robustness of the production path (100/100 call ends received, 100/100 summaries in the database, 0 errors), not yet the real capacity of a GPU. Final LLM-written summaries arrive in 30 s median and 55 s at the 95th percentile.
- Not handled yet: a transfer reusing the same call identifier overwrites the first part of the call; no real Avaya or Genesys connector is written yet; STT and LLM capacity on the center's GPU still has to be measured in a pilot.
- The current version works in French; Darija and Arabic are not supported yet.

## What's next

An integration layer independent of telephony (Avaya, Genesys…) and CRM, a pilot in Casablanca call centers, and local transcription with Faster-Whisper.
