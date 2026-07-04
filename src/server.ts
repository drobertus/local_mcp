import { McpServer, StdioServerTransport } from '@modelcontextprotocol/sdk';

const transport = new StdioServerTransport();
export const server = new McpServer(transport);
server.start();