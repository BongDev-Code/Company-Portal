// Utility functions
function getTodayKey() {
  const today = new Date();
  return (
    today.getFullYear() +
    "-" +
    (today.getMonth() + 1).toString().padStart(2, "0") +
    "-" +
    today.getDate().toString().padStart(2, "0")
  );
}

function getRegister() {
  const year = new Date().getFullYear();
  const data = JSON.parse(localStorage.getItem("attendanceRegister") || "{}");
  // Reset yearly
  if (data.year !== year) {
    localStorage.setItem(
      "attendanceRegister",
      JSON.stringify({ year, records: {} })
    );
    return { year, records: {} };
  }
  return data;
}

function saveRegister(data) {
  localStorage.setItem("attendanceRegister", JSON.stringify(data));
}

function updateFooterYear() {
  document.getElementById("year").textContent = new Date().getFullYear();
}

function updateDateTime() {
  const now = new Date();
  document.getElementById("current-date").textContent =
    now.toLocaleDateString();
  document.getElementById("current-time").textContent =
    now.toLocaleTimeString();
}

function renderTodayRegister() {
  const data = getRegister();
  const todayKey = getTodayKey();
  const tbody = document.querySelector("#register-table tbody");
  tbody.innerHTML = "";
  if (data.records && data.records[todayKey]) {
    data.records[todayKey].forEach((entry) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${entry.name}</td><td>${
        entry.clockIn || ""
      }</td><td>${entry.clockOut || ""}</td>`;
      tbody.appendChild(tr);
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  updateFooterYear();
  updateDateTime();
  setInterval(updateDateTime, 1000);
  renderTodayRegister();

  document
    .getElementById("clock-in-btn")
    .addEventListener("click", function () {
      const name = document.getElementById("employee-name").value.trim();
      if (!name) return alert("Please enter your name.");
      const now = new Date();
      const time = now.toLocaleTimeString();
      const todayKey = getTodayKey();
      let data = getRegister();
      if (!data.records[todayKey]) data.records[todayKey] = [];
      // Prevent double clock-in
      let entry = data.records[todayKey].find((e) => e.name === name);
      if (!entry) {
        data.records[todayKey].push({ name, clockIn: time, clockOut: "" });
      } else {
        entry.clockIn = time;
      }
      saveRegister(data);
      renderTodayRegister();
    });

  document
    .getElementById("clock-out-btn")
    .addEventListener("click", function () {
      const name = document.getElementById("employee-name").value.trim();
      if (!name) return alert("Please enter your name.");
      const now = new Date();
      const time = now.toLocaleTimeString();
      const todayKey = getTodayKey();
      let data = getRegister();
      if (!data.records[todayKey]) return alert("No clock-in found for today.");
      let entry = data.records[todayKey].find((e) => e.name === name);
      if (!entry) return alert("No clock-in found for this name today.");
      entry.clockOut = time;
      saveRegister(data);
      renderTodayRegister();
    });
});
