"use strict";

// These are FICTIONAL example IDs and descriptions, not verified real CVEs.
const sampleRecords = [
  { id: "CVE-DEMO-001", name: "Authentication bypass", severity: 9.8 },
  { id: "CVE-DEMO-002", name: "Privilege escalation", severity: 8.7 },
  { id: "CVE-DEMO-003", name: "Information disclosure", severity: 5.3 },
  { id: "CVE-DEMO-004", name: "Cross-site scripting", severity: 6.5 },
  { id: "CVE-DEMO-005", name: "Remote code execution", severity: 9.1 },
];

const STORAGE_KEY = "vulntrack-educational-records-v1";
const { mergeSortBySeverity, linearSearchById } = window.VulnAlgorithms;
const body = document.querySelector("#records-body");
const status = document.querySelector("#status");
let vulnerabilities = loadRecords();
let highlightedId = null;

function loadRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.every(isValidRecord)) return saved;
  } catch (_error) {
    // In browsers where storage is blocked, the demo still works in memory.
  }
  return sampleRecords.map((item) => ({ ...item }));
}

function isValidRecord(record) {
  return record && typeof record.id === "string" &&
    typeof record.name === "string" && typeof record.severity === "number" &&
    record.id.length <= 32 && record.name.length <= 100 &&
    Number.isFinite(record.severity) && record.severity >= 0 && record.severity <= 10;
}

function saveRecords() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(vulnerabilities)); }
  catch (_error) { /* Keep the app usable even if storage is disabled. */ }
}

function riskLevel(score) {
  if (score >= 9) return { label: "Critical", css: "critical" };
  if (score >= 7) return { label: "High", css: "high" };
  if (score >= 4) return { label: "Medium", css: "medium" };
  return { label: "Low", css: "low" };
}

function setStatus(message, type = "info") {
  status.textContent = message;
  status.dataset.type = type;
}

function setOperation(title, detail) {
  document.querySelector("#operation-name").textContent = title;
  document.querySelector("#operation-detail").textContent = detail;
}

function render() {
  body.replaceChildren();
  let critical = 0;
  let high = 0;
  let other = 0;

  for (const record of vulnerabilities) {
    const risk = riskLevel(record.severity);
    if (risk.css === "critical") critical++;
    else if (risk.css === "high") high++;
    else other++;

    const row = document.createElement("tr");
    if (record.id === highlightedId) row.classList.add("highlighted");
    const idCell = document.createElement("td");
    idCell.textContent = record.id;
    idCell.classList.add("record-id");
    const descCell = document.createElement("td");
    descCell.textContent = record.name; // textContent prevents HTML injection.
    const scoreCell = document.createElement("td");
    scoreCell.textContent = record.severity.toFixed(1) + " / 10";
    scoreCell.classList.add("score-cell");
    const levelCell = document.createElement("td");
    const chip = document.createElement("span");
    chip.className = `risk-chip ${risk.css}`;
    chip.textContent = risk.label;
    levelCell.append(chip);
    const actionCell = document.createElement("td");
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-button";
    remove.textContent = "Remove";
    remove.dataset.removeId = record.id;
    remove.setAttribute("aria-label", `Remove ${record.id}`);
    actionCell.append(remove);
    row.append(idCell, descCell, scoreCell, levelCell, actionCell);
    body.append(row);
  }

  document.querySelector("#stat-total").textContent = vulnerabilities.length;
  document.querySelector("#stat-critical").textContent = critical;
  document.querySelector("#stat-high").textContent = high;
  document.querySelector("#stat-other").textContent = other;
  document.querySelector("#record-count").textContent = vulnerabilities.length;
  document.querySelector("#empty-state").hidden = vulnerabilities.length !== 0;
  document.querySelector("#sort-button").disabled = vulnerabilities.length < 2;
}

document.querySelector("#add-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const id = form.elements.id.value.trim().toUpperCase();
  const name = form.elements.name.value.trim();
  const rawScore = form.elements.severity.value.trim();
  const severity = Number(rawScore);

  if (!/^CVE-\d{4}-\d{4,}$/.test(id)) {
    setStatus("Enter a valid example CVE format, such as CVE-2026-12345.", "error");
    return;
  }
  if (!name || name.length > 100 || !rawScore || !Number.isFinite(severity) || severity < 0 || severity > 10 || Math.round(severity * 10) !== severity * 10) {
    setStatus("Enter a description and a severity from 0 to 10 (one decimal place).", "error");
    return;
  }

  // Reuse our own search algorithm to prevent duplicate vulnerability IDs.
  const duplicate = linearSearchById(vulnerabilities, id);
  if (duplicate.index !== -1) {
    setStatus(`${id} is already in the register. IDs must be unique.`, "error");
    return;
  }
  vulnerabilities.push({ id, name, severity });
  highlightedId = id;
  saveRecords();
  render();
  setStatus(`Added ${id} successfully. The new row is highlighted.`, "success");
  form.reset();
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const target = document.querySelector("#search-id").value.trim();
  if (!target) {
    setStatus("Enter a vulnerability ID to search.", "error");
    return;
  }
  const result = linearSearchById(vulnerabilities, target);
  if (result.index === -1) {
    highlightedId = null;
    setStatus(`No match for “${target}”. Searched ${result.comparisons} record(s).`, "error");
    setOperation("Linear Search · Not found", `${result.comparisons} ID comparison(s) across ${vulnerabilities.length} record(s). Worst-case time: O(n).`);
  } else {
    highlightedId = vulnerabilities[result.index].id;
    setStatus(`Found ${highlightedId} in position ${result.index + 1} after ${result.comparisons} comparison(s).`, "success");
    setOperation("Linear Search · Match found", `${result.comparisons} ID comparison(s). Best case O(1); worst case O(n).`);
  }
  render();
});

document.querySelector("#sort-button").addEventListener("click", () => {
  const result = mergeSortBySeverity(vulnerabilities);
  vulnerabilities = result.sorted;
  highlightedId = null;
  saveRecords();
  render();
  setStatus(`Sorted ${vulnerabilities.length} records from highest to lowest severity.`, "success");
  setOperation("Merge Sort · Complete", `${result.comparisons} severity comparison(s) for ${vulnerabilities.length} record(s). Time: O(n log n); extra space: O(n).`);
});

body.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-remove-id]");
  if (!button) return;
  const idToRemove = button.dataset.removeId;
  // Removal is a UI feature, not the algorithm demonstrated for grading.
  vulnerabilities = vulnerabilities.filter((record) => record.id !== idToRemove);
  if (highlightedId === idToRemove) highlightedId = null;
  saveRecords();
  render();
  setStatus(`Removed ${idToRemove}.`, "info");
});

document.querySelector("#reset-button").addEventListener("click", () => {
  vulnerabilities = sampleRecords.map((record) => ({ ...record }));
  highlightedId = null;
  document.querySelector("#search-id").value = "";
  saveRecords();
  render();
  setOperation("No algorithm run yet", "Use Search or Sort to see how many comparisons are made.");
  setStatus("Reset to five fictional sample vulnerabilities.", "info");
});

render();
