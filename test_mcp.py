import json
import unittest
from opportunity_mcp import handle, match

class TestMCP(unittest.TestCase):
    def test_initialize(self):
        response = handle({"id": 1, "method": "initialize", "params": {"protocolVersion": "2025-03-26"}})
        self.assertEqual(response["result"]["protocolVersion"], "2025-03-26")

    def test_notification(self):
        self.assertIsNone(handle({"method": "notifications/initialized"}))

    def test_tool_list(self):
        self.assertEqual(len(handle({"id": 2, "method": "tools/list"})["result"]["tools"]), 3)

    def test_rank_and_evidence(self):
        result = match(["strategy", "product", "gtm"])
        self.assertEqual(result[0]["capability_fit"], 100)
        self.assertEqual(result[0]["evidence"], "inferred_opportunity")

    def test_tool_call(self):
        response = handle({"id": 3, "method": "tools/call", "params": {"name": "get_evidence", "arguments": {"id": "A"}}})
        data = json.loads(response["result"]["content"][0]["text"])
        self.assertTrue(data["fictional"])
        self.assertEqual(data["data"]["id"], "A")

if __name__ == "__main__":
    unittest.main()
