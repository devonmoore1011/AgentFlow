function blank(v) {
  return (v === undefined || v === null || v === "") ? '<span class="muted">—</span>' : escapeHtml(String(v));
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtMoney(n) {
  if (typeof n !== "number") return '<span class="muted">—</span>';
  return "$" + n.toFixed(2);
}

function renderClientsTable(tbodyId) {
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  const rows = (window.AGENTFLOW_CLIENTS || []).map(c => `
    <tr>
      <td>${blank(c.firstName)}</td>
      <td>${blank(c.lastName)}</td>
      <td>${blank(c.service)}</td>
      <td>${blank(c.address)}</td>
      <td>${blank(c.number)}</td>
      <td>${blank(c.email)}</td>
      <td><a class="detail" href="clients/${encodeURIComponent(c.id)}.html">View</a></td>
    </tr>
  `).join("");
  tbody.innerHTML = rows || `<tr><td colspan="7" class="muted">No clients yet.</td></tr>`;
}

function renderInvoicesTable(tbodyId) {
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  const rows = (window.AGENTFLOW_INVOICES || []).map(i => `
    <tr>
      <td>${blank(i.id)}</td>
      <td>${blank(i.clientName)}</td>
      <td>${blank(i.date)}</td>
      <td>${fmtMoney(i.amount)}</td>
      <td>${blank(i.status)}</td>
      <td><a class="detail" href="invoices/${encodeURIComponent(i.id)}.html">View</a></td>
    </tr>
  `).join("");
  tbody.innerHTML = rows || `<tr><td colspan="6" class="muted">No invoices yet.</td></tr>`;
}
