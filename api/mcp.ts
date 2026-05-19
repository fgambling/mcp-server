import { createMcpExpressApp } from "@modelcontextprotocol/sdk/server/express.js";
import cors from "cors";

import { handleMcpRequest } from "../src/server.js";

const app = createMcpExpressApp({
  host: "0.0.0.0"
});

app.use(cors());
app.all("/api/mcp", (req, res) => {
  void handleMcpRequest(req, res);
});

export default function handler(req: Parameters<typeof app>[0], res: Parameters<typeof app>[1]) {
  return app(req, res);
}
