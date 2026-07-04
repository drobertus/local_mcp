import { Client, StdioServerTransport } from '@modelcontextprotocol/sdk';

const transport = new StdioServerTransport();
export const client = new Client(transport);
