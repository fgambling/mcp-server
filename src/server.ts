import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import type { Request, Response } from "express";
import { z } from "zod";

import {
  countCustomerProperties,
  getCustomerProperties,
  getProjectStatus,
  getTodayAppointments
} from "./constructoo-data.js";

function toolResult(data: Record<string, unknown>) {
  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(data, null, 2)
      }
    ],
    structuredContent: data
  };
}

export function createConstructooMcpServer() {
  const server = new McpServer({
    name: "constructoo-mock-data",
    version: "0.1.0"
  });

  server.registerTool(
    "count_customer_properties",
    {
      title: "Count customer properties",
      description: "Count how many properties are linked to a Constructoo customer by customer name.",
      inputSchema: {
        customerName: z.string().describe("The customer's display name, for example Charlie.")
      }
    },
    async ({ customerName }) => toolResult(countCustomerProperties(customerName))
  );

  server.registerTool(
    "get_customer_properties",
    {
      title: "Get customer properties",
      description: "Return properties and active projects linked to a Constructoo customer by customer name.",
      inputSchema: {
        customerName: z.string().describe("The customer's display name, for example Charlie.")
      }
    },
    async ({ customerName }) => toolResult(getCustomerProperties(customerName))
  );

  server.registerTool(
    "get_project_status",
    {
      title: "Get project status",
      description: "Return status, property, tradesperson, appointment, and checklist details for a Constructoo project.",
      inputSchema: {
        projectId: z.string().describe("The Constructoo project id, for example proj_kitchen_tap.")
      }
    },
    async ({ projectId }) => toolResult(getProjectStatus(projectId))
  );

  server.registerTool(
    "get_today_appointments",
    {
      title: "Get today's appointments",
      description: "Return today's appointments for a Constructoo customer by customer name.",
      inputSchema: {
        customerName: z.string().describe("The customer's display name, for example Charlie."),
        date: z.string().optional().describe("Optional ISO date in YYYY-MM-DD format. Defaults to 2026-05-18 for the spike.")
      }
    },
    async ({ customerName, date }) => toolResult(getTodayAppointments(customerName, date))
  );

  return server;
}

export async function handleMcpRequest(req: Request, res: Response) {
  if (req.method === "GET") {
    res.status(200).json({
      name: "Constructoo mock MCP server",
      endpoint: "/api/mcp",
      tools: [
        "count_customer_properties",
        "get_customer_properties",
        "get_project_status",
        "get_today_appointments"
      ]
    });
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({
      jsonrpc: "2.0",
      error: {
        code: -32000,
        message: "Method not allowed."
      },
      id: null
    });
    return;
  }

  const server = createConstructooMcpServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
  });

  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error("Error handling MCP request:", error);
    if (!res.headersSent) {
      res.status(500).json({
        jsonrpc: "2.0",
        error: {
          code: -32603,
          message: "Internal server error"
        },
        id: null
      });
    }
  } finally {
    await transport.close();
    await server.close();
  }
}
