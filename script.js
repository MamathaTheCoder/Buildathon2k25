let moods = [];
let journalEntries = [];
let chart;

function logMood(mood) {
  moods.push({ mood, date: new Date().toLocaleDateString() });
  updateChart();
}

function saveJournal() {
  const entry = document.getElementById("journalEntry").value;
  if (entry.trim() !== "") {
    journalEntries.push({ entry, date: new Date().toLocaleDateString() });
    alert("Journal saved!");
    document.getElementById("journalEntry").value = "";
  }
}

function togglePrivacy() {
  const journal = document.querySelector(".journal-section");
  journal.classList.toggle("hidden");
}

function exportPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text("My Wellness Journal", 20, 20);

  journalEntries.forEach((item, i) => {
    doc.text(`${i+1}. [${item.date}] ${item.entry}`, 20, 30 + i*10);
  });

  doc.save("wellness_journal.pdf");
}
function mockRecord() {
  const status = document.getElementById("recordStatus");
  status.innerText = "🎙️ Recording... (mock only)";
  setTimeout(() => {
    status.innerText = "✅ Audio saved (not real)";
  }, 3000);  // 3 seconds delay to simulate recording
}

function updateChart() {
  const ctx = document.getElementById("moodChart").getContext("2d");
  
  // Get dates and moods
  const labels = moods.map(m => m.date);
  
  // Convert mood emojis to numbers for chart plotting
  const data = moods.map(m => {
    if (m.mood === "😊") return 1;   // Happy
    if (m.mood === "😐") return 2;   // Neutral
    if (m.mood === "😢") return 3;   // Sad
    if (m.mood === "😡") return 4;   // Angry
    if (m.mood === "😴") return 5;   // Sleepy
    return 0;
  });

  // If the chart exists, destroy it before creating a new one
  if (chart) chart.destroy();

  // Create a new chart
  chart = new Chart(ctx, {
    type: "bar",  // You can change to "line" if you prefer a line chart
    data: {
      labels: labels,  // X-axis: Dates
      datasets: [{
        label: "Mood Tracker",  // Y-axis: Mood Values
        data: data,  // Mood data (converted to numbers)
        backgroundColor: "#6a82fb",  // Bar color
        borderColor: "#4c6ef5",  // Bar border color
        borderWidth: 1,
      }]
    },
    options: {
      scales: {
        y: { 
          beginAtZero: true,  // Start y-axis at zero
          ticks: { stepSize: 1 }  // Set the step for y-axis values
        }
      }
    }
  });
}


// Motivational quotes rotation
const quotes = [
  "Believe in yourself 💪",
  "Take a deep breath 🌿",
  "One step at a time 🚶",
  "Happiness is homemade 😊",
  "You are stronger than you think 🌟"
];

let qIndex = 0;
function showQuote() {
  document.getElementById("quote").innerText = quotes[qIndex];
  qIndex = (qIndex + 1) % quotes.length;
}
setInterval(showQuote, 4000);
showQuote();
