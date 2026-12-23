# Product briefs

## CommerceOps

**Mandate:** Help a small multichannel commerce operator spend less time reconciling sales and more time making decisions about inventory, fulfillment and margin.

**Product hypothesis:** A shared view of marketplace transactions and inventory can surface exceptions that would otherwise be hidden across platform-specific dashboards.

**Workflow:** Normalize orders → deduct fees → calculate expected payout → compare with reported payout → flag discrepancies → detect oversold SKUs → prioritize exceptions.

**Public prototype:** A fictional eBay, Poshmark and Depop dataset. Adjust reported payouts and inventory, apply a marketplace filter, and review how expected cash and inventory exceptions change. The prototype does not use actual seller data and its deterministic rules are not a live AI integration.

**Commercial opportunity:** A lightweight commerce-operations layer for independent sellers and small brands. Validate time saved, reconciliation accuracy and avoided inventory conflicts before adding costly integrations. Potential model: subscription priced by marketplace or transaction volume.

## Opportunity Agent

**Mandate:** Represent candidates through their capabilities rather than simply serving more job listings.

**What was built:** A private local MCP server and intelligence engine that retrieves records, stores evidence, ranks opportunities, separates existence from match confidence, and supports relationship-path and outcome tracking. It includes adapters for employer ATS boards and public company signals.

**Product decision:** Evidence and capability fit are different. A confirmed vacancy may be a weak fit; a compelling business signal is not proof of a vacancy. The system must distinguish both before suggesting action.

**Public prototype:** A synthetic opportunity dataset and transparent capability ranking. The browser demo shows the two axes separately. A minimal Python stdio MCP example exposes list, matching and evidence tools using a fixed fictional dataset. It is not the private engine, a live job search or an official SDK implementation.

**Try MCP:** `python3 opportunity_mcp.py` launches the server. Send newline-delimited JSON-RPC requests on stdin. For example:

```json
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"portfolio-demo","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"match_opportunities","arguments":{"capabilities":["strategy","product","partnerships"]}}}
```

A compatible MCP host can also invoke the script with a Python 3 executable and the absolute script path. No live sources or personal profile data are bundled.

**Commercial opportunity:** Candidate-side talent representation, executive search support and evidence-led opportunity intelligence. Validate qualified introductions and interviews rather than raw listing volume.

### Agency New Business edition

**Mandate:** Help agencies identify prospective clients whose emerging business needs match the agency's capabilities, before a formal pitch or brief exists.

**Workflow:** Identify signals such as market expansion, product launches, funding and leadership moves → capture evidence → match the agency's capabilities → formulate a pitch hypothesis → identify a decision-maker role and relationship path → prioritize the next action.

**Public adaptation:** A working browser demonstration using fictional company signals and agency capabilities. The same capability-matching logic is reused; verified business triggers are kept separate from confirmed briefs and unverified signals. Pitch hypotheses and introduction paths are illustrative, not verified opportunities or contacts. The edition does not access live news, CRM or contact data, send outreach, or expose new MCP tools.

**Commercial opportunity:** Business development intelligence for creative, PR, experiential and brand agencies. Validate qualified conversations and pitch opportunities, not lead volume.

## Membi

**Thoughtful AI**

**Mandate:** Help people move from intention to action through conversational support that adapts to what actually helps them start.

**What was built:** A WhatsApp-first private MVP with a TypeScript/Express orchestration layer, a safety classifier, model-assisted state classification and response generation, Supabase history, timed check-backs and weighted intervention selection. The original architecture separates safety and deterministic product rules from generative AI.

**Product decision:** The key loop is priority → ignition → execution → learning. If an intervention fails, the next one should change rather than send another generic reminder.

**Public prototype:** Choose a fictional task and friction point; accept a small intervention, report the outcome and see the follow-up adapt. It uses rules instead of a live language model and does not collect or retain user data.

**Commercial opportunity:** A conversational activation product with a narrow initial audience and measurable task-start, completion and return rates. Validate retention and usefulness while preserving user agency and safety.

## OpenWorks

**Mandate:** Identify where AI can create practical organizational value before committing to a particular tool or implementation.

**Product foundation:** Business discovery questionnaire covering current tools, process maturity, recurring pain points, goals, constraints and appetite for change.

**Product decision:** Assess value and readiness together. A high-value workflow with scattered data or sensitive information may need process cleanup, access controls or a small supervised pilot first.

**Public prototype:** An interactive assessment scores a chosen workflow on repetitive effort, process readiness, expected impact and data sensitivity. It returns the suggested pilot, prerequisite and indicative weekly time-recovery range. Scores and estimates are illustrative, not validated business results.

**Commercial opportunity:** A discovery and implementation-planning product for teams. Validate assessment-to-pilot conversion and baseline-to-post-pilot operating improvement.
