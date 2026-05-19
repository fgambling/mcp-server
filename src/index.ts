import { createMcpExpressApp } from "@modelcontextprotocol/sdk/server/express.js";
import cors from "cors";

import { handleMcpRequest } from "./server.js";

const port = Number(process.env.PORT || 8788);
const host = process.env.HOST || "127.0.0.1";

const app = createMcpExpressApp({ host });

app.use(cors());

app.all("/api/mcp", (req, res) => {
  void handleMcpRequest(req, res);
});

app.listen(port, host, () => {
  console.log(`Constructoo mock MCP server listening on http://${host}:${port}/api/mcp`);
});
