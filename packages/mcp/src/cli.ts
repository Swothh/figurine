#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createServer } from "./server";

// stdout carries the protocol; anything else goes to stderr.
await createServer().connect(new StdioServerTransport());
console.error("figurine MCP server running on stdio");
