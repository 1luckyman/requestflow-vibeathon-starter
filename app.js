/*
  RequestFlow Starter App
  Simple browser-only app. No backend, login, database, real data, paid tools, or external libraries.
*/
let requests = [...starterRequests];
const form = document.getElementById("requestForm");
const requestList = document.getElementById("requestList");
const dashboard = document.getElementById("dashboard");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
function normalizeStatus(status) { return status.toLowerCase().replaceAll(" ", "-"); }
function formatCurrency(value) { return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value); }
function isDateInPast(dateString) { const today = new Date(); const requestedDate = new Date(dateString + "T00:00:00"); today.setHours(0,0,0,0); return requestedDate < today; }
function recommendRequest(request) {
  /* PARTICIPANT TODO: Improve these rules with help from an AI assistant. */
  if (isDateInPast(request.requestedDate)) return "Deny";
  if (!request.justification || request.justification.trim().length < 20) return "Needs More Info";
  if (request.risk === "High") return "Escalate";
  if (request.cost > 500) return "Escalate";
  if (request.cost >= 250 && request.cost <= 500) return "Needs Review";
  if (request.cost < 250 && request.risk === "Low") return "Approve";
  return "Needs Review";
}
function addRequest(event) {
  event.preventDefault();
  const newRequest = {
    id: Date.now(),
    title: document.getElementById("title").value,
    requestType: document.getElementById("requestType").value,
    attendees: Number(document.getElementById("attendees").value),
    cost: Number(document.getElementById("cost").value),
    risk: document.getElementById("risk").value,
    requestedDate: document.getElementById("requestedDate").value,
    justification: document.getElementById("justification").value,
    recommendation: "",
    status: "Submitted",
    reviewerNote: ""
  };
  newRequest.recommendation = recommendRequest(newRequest);
  requests.unshift(newRequest);
  form.reset();
  renderApp();
}
function adjudicateRequest(id, decision) {
  /* PARTICIPANT TODO: Add reviewer comments or require a reason when overriding app recommendation. */
  requests = requests.map(request => request.id === id ? { ...request, status: decision } : request);
  renderApp();
}
function getDashboardMetrics() {
  const total = requests.length;
  const approved = requests.filter(request => request.status === "Approved").length;
  const needsMoreInfo = requests.filter(request => request.status === "Needs More Info").length;
  const denied = requests.filter(request => request.status === "Denied").length;
  const escalated = requests.filter(request => request.status === "Escalated").length;
  const totalCost = requests.reduce((sum, request) => sum + request.cost, 0);
  const averageCost = total === 0 ? 0 : totalCost / total;
  return { total, approved, needsMoreInfo, denied, escalated, averageCost };
}
function renderDashboard() {
  const metrics = getDashboardMetrics();
  dashboard.innerHTML = `
    <div class="metric-card"><span>Total Requests</span><strong>${metrics.total}</strong></div>
    <div class="metric-card"><span>Approved</span><strong>${metrics.approved}</strong></div>
    <div class="metric-card"><span>Needs More Info</span><strong>${metrics.needsMoreInfo}</strong></div>
    <div class="metric-card"><span>Denied</span><strong>${metrics.denied}</strong></div>
    <div class="metric-card"><span>Escalated</span><strong>${metrics.escalated}</strong></div>
    <div class="metric-card"><span>Average Cost</span><strong>${formatCurrency(metrics.averageCost)}</strong></div>`;
}
function getVisibleRequests() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedStatus = statusFilter.value;
  return requests.filter(request => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm) || request.requestType.toLowerCase().includes(searchTerm) || request.justification.toLowerCase().includes(searchTerm);
    const matchesStatus = selectedStatus === "All" || request.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });
}
function renderRequests() {
  const visibleRequests = getVisibleRequests();
  if (visibleRequests.length === 0) { requestList.innerHTML = `<p class="note">No matching requests found.</p>`; return; }
  requestList.innerHTML = visibleRequests.map(request => {
    const recommendationClass = normalizeStatus(request.recommendation);
    const statusClass = normalizeStatus(request.status);
    return `<article class="request-card">
      <div class="request-card-header"><div><h3>${request.title}</h3><p class="request-meta">${request.requestType} • ${request.attendees} attendees • ${formatCurrency(request.cost)} • ${request.risk} risk</p></div><span class="badge ${statusClass}">${request.status}</span></div>
      <p>${request.justification}</p>
      <p><strong>App Recommendation:</strong> <span class="badge ${recommendationClass}">${request.recommendation}</span></p>
      <div class="decision-actions">
        <button onclick="adjudicateRequest(${request.id}, 'Approved')">Approve</button>
        <button onclick="adjudicateRequest(${request.id}, 'Needs More Info')">Needs More Info</button>
        <button onclick="adjudicateRequest(${request.id}, 'Denied')">Deny</button>
        <button onclick="adjudicateRequest(${request.id}, 'Escalated')">Escalate</button>
      </div>
    </article>`;
  }).join("");
}
function renderApp() { renderDashboard(); renderRequests(); }
form.addEventListener("submit", addRequest);
searchInput.addEventListener("input", renderRequests);
statusFilter.addEventListener("change", renderRequests);
renderApp();
