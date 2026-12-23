# Simone Berry | Product & Venture Portfolio

**Wildly curious. Seriously commercial.**

I like solving problems. When something feels more complicated than it needs to be, I start thinking about how to make it work better. This is a collection of systems I've built to test those ideas, alongside products I've brought to market.

**[Open the interactive portfolio](https://pocbaddie.github.io/product-portfolio/)**

## Products

| Product | Business problem | Evidence |
| --- | --- | --- |
| **CommerceOps** | Multichannel sellers cannot easily reconcile orders, fees, payouts and shared inventory. | [Commerce operations demo](https://pocbaddie.github.io/product-portfolio/#luxe) · [Product brief](PRODUCTS.md#commerceops) |
| **Opportunity Agent** | Traditional job search and agency new business miss emerging opportunities and confuse relevance with evidence. | [Executive edition](https://pocbaddie.github.io/product-portfolio/#opportunity) · [Agency New Business edition](https://pocbaddie.github.io/product-portfolio/#opportunity-agency) · [Runnable MCP example](opportunity_mcp.py) · [Product brief](PRODUCTS.md#opportunity-agent) |
| **Membi (Thoughtful AI)** | Knowing what to do is not the same as starting. Reminders often fail to adapt when a person gets stuck. | [Adaptive activation demo](https://pocbaddie.github.io/product-portfolio/#membi) · [Product brief](PRODUCTS.md#membi) |
| **OpenWorks** | Teams adopt AI tools before identifying operational bottlenecks, readiness and measurable value. | [Opportunity assessment demo](https://pocbaddie.github.io/product-portfolio/#openworks) · [Product brief](PRODUCTS.md#openworks) |

## Commercial case studies

| Product | What it proves |
| --- | --- |
| [PlayNet](CASE-STUDIES.md#playnet) | Zero-to-one SaaS product development, audience intelligence, blockchain integration and enterprise commercialization. |
| [POC Lab](CASE-STUDIES.md#poc-lab--immersive-technology--consumer-innovation) | Immersive product development and enterprise commercialization, featuring Cultureverse for Walmart. |

## Run the demonstrations

Open `index.html` in a browser after downloading or cloning this repository. All four demos work locally with fictional inputs, no accounts, no API keys and no installation.

```sh
node --test tests.js
python3 -m unittest test_mcp.py
python3 opportunity_mcp.py
```

The last command starts an illustrative stdio MCP server; connect it to an MCP-compatible host or send a JSON-RPC request as described in [the product brief](PRODUCTS.md#opportunity-agent).

## Scope and privacy

CommerceOps and OpenWorks are self-contained portfolio prototypes. Membi and Opportunity Agent have separate private application repositories; the public demonstrations are deliberately simplified, synthetic-data examples of their product logic, not copies of their production systems. PlayNet and POC Lab are documented as commercial case studies, not source-code releases. The examples here do not connect to live marketplaces, employers, contacts, messaging platforms or company systems.
