document.getElementById("scanBtn").addEventListener("click", scanEmail);

function scanEmail() {
  const email = document.getElementById("emailInput").value.trim();
  if (!email) return alert("Enter an email address");

  const results = document.getElementById("results");
  results.innerHTML = "";

  const calendarURL =
    `https://calendar.google.com/calendar/u/0/embed?src=${encodeURIComponent(email)}`;

  const mapsURL =
    `https://www.google.com/maps/contrib/?hl=en&query=${encodeURIComponent(email)}`;

  const hibpURL =
    `https://haveibeenpwned.com/account/${encodeURIComponent(email)}`;

  const card = document.createElement("div");
  card.className = "result-card";
  card.innerHTML = `
    <div class="result-header">
      <h3>${email}</h3>
    </div>

    <div class="actions">
      <button class="action-btn" id="calBtn">Google Calendar</button>
      <button class="action-btn" id="mapsBtn">Google Maps</button>
      <button class="action-btn" id="hibpBtn">Breach Check</button>
    </div>
  `;

  results.appendChild(card);

  document.getElementById("calBtn").onclick = () =>
    window.open(calendarURL, "_blank");

  document.getElementById("mapsBtn").onclick = () =>
    window.open(mapsURL, "_blank");

  document.getElementById("hibpBtn").onclick = () =>
    window.open(hibpURL, "_blank");
}
