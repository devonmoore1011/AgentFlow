// Sample data for AgentFlow. Replace with real records from your Google Sheet.
// Fields intentionally allow blanks — unavailable fields render as "—".

window.AGENTFLOW_CLIENTS = [
  {
    id: "acme",
    firstName: "Jane",
    lastName: "Doe",
    service: "Chatbot integration",
    address: "123 Main St, Austin, TX",
    number: "(512) 555-0142",
    email: "jane@acme.com"
  },
  {
    id: "northwind",
    firstName: "Carlos",
    lastName: "Rivera",
    service: "Workflow automation",
    address: "",
    number: "(415) 555-0199",
    email: "carlos@northwind.io"
  },
  {
    id: "lumen",
    firstName: "Priya",
    lastName: "Shah",
    service: "Custom agent",
    address: "88 Market St, San Francisco, CA",
    number: "",
    email: "priya@lumen.ai"
  }
];

window.AGENTFLOW_INVOICES = [
  {
    id: "inv-1001",
    clientId: "acme",
    clientName: "Jane Doe",
    date: "2026-03-12",
    amount: 2400.00,
    status: "Paid",
    description: "March retainer — Chatbot integration"
  },
  {
    id: "inv-1002",
    clientId: "northwind",
    clientName: "Carlos Rivera",
    date: "2026-03-28",
    amount: 1750.00,
    status: "Sent",
    description: "Workflow automation — phase 1"
  },
  {
    id: "inv-1003",
    clientId: "lumen",
    clientName: "Priya Shah",
    date: "2026-04-05",
    amount: 3200.00,
    status: "Draft",
    description: "Custom agent build — deposit"
  }
];
