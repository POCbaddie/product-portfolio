"""Illustrative local MCP server for fictional opportunity records. No network."""
import json
import sys

RECORDS = [
    {"id": "A", "company": "Juniper Labs", "title": "GM, New Ventures",
     "skills": ["strategy", "product", "partnerships", "commercialization"],
     "evidence": "confirmed_vacancy", "source": "Fictional direct-employer ATS record"},
    {"id": "B", "company": "Northstar Commerce", "title": "Head of Commercial Strategy",
     "skills": ["strategy", "gtm", "commercialization", "partnerships"],
     "evidence": "unverified_listing", "source": "Fictional aggregator record"},
    {"id": "C", "company": "Marigold AI", "title": "Potential consumer product lead",
     "skills": ["strategy", "product", "gtm"], "evidence": "inferred_opportunity",
     "source": "Fictional funding and product-expansion signal"},
    {"id": "D", "company": "Pioneer Cloud", "title": "Director, Enterprise Sales",
     "skills": ["quota sales", "gtm"], "evidence": "confirmed_vacancy",
     "source": "Fictional direct-employer ATS record"},
]

def match(capabilities):
    if not isinstance(capabilities, list) or not all(isinstance(s, str) for s in capabilities):
        raise ValueError("capabilities must be an array of strings")
    caps = {s.strip().lower() for s in capabilities}
    ranked = []
    for r in RECORDS:
        matches = [s for s in r["skills"] if s in caps]
        action = {"confirmed_vacancy": "Review role", "unverified_listing": "Verify employer source",
                  "inferred_opportunity": "Research business need"}[r["evidence"]]
        ranked.append(dict(r, capability_fit=round(100 * len(matches) / len(r["skills"])),
                           matches=matches, next_action=action))
    return sorted(ranked, key=lambda r: (-r["capability_fit"], r["id"]))

TOOLS = [
    {"name": "list_opportunities", "description": "List fictional opportunity records and evidence.",
     "inputSchema": {"type": "object", "properties": {}}},
    {"name": "match_opportunities", "description": "Rank fictional roles by capability coverage; retain evidence class.",
     "inputSchema": {"type": "object", "properties": {"capabilities": {"type": "array", "items": {"type": "string"}}}, "required": ["capabilities"]}},
    {"name": "get_evidence", "description": "Inspect an illustrative evidence record by ID.",
     "inputSchema": {"type": "object", "properties": {"id": {"type": "string"}}, "required": ["id"]}},
]

def handle(request):
    method = request.get("method")
    if "id" not in request:
        return None
    response = {"jsonrpc": "2.0", "id": request["id"]}
    try:
        params = request.get("params", {})
        if method == "initialize":
            requested = params.get("protocolVersion")
            result = {"protocolVersion": requested if requested in {"2024-11-05", "2025-03-26"} else "2025-03-26",
                      "capabilities": {"tools": {}}, "serverInfo": {"name": "opportunity-portfolio-demo", "version": "1.0.0"}}
        elif method == "ping":
            result = {}
        elif method == "tools/list":
            result = {"tools": TOOLS}
        elif method == "tools/call":
            name, args = params.get("name"), params.get("arguments", {})
            if name == "list_opportunities":
                data = RECORDS
            elif name == "match_opportunities":
                data = match(args.get("capabilities"))
            elif name == "get_evidence":
                data = next((r for r in RECORDS if r["id"] == args.get("id")), None)
                if data is None:
                    raise ValueError("Unknown evidence ID")
            else:
                raise ValueError("Unknown tool")
            result = {"content": [{"type": "text", "text": json.dumps({"fictional": True, "data": data})}]}
        else:
            return dict(response, error={"code": -32601, "message": "Method not found"})
        return dict(response, result=result)
    except (ValueError, TypeError, AttributeError) as exc:
        return dict(response, error={"code": -32602, "message": str(exc)})

def main():
    for line in sys.stdin:
        try:
            request = json.loads(line)
            if not isinstance(request, dict):
                raise ValueError("Expected JSON-RPC object")
            response = handle(request)
        except (ValueError, TypeError):
            response = {"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": "Invalid JSON request"}}
        if response is not None:
            print(json.dumps(response), flush=True)

if __name__ == "__main__":
    main()
