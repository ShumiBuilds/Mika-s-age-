// === CONFIG ===
// Set Mika's birth YEAR here (local time). Month is 0-indexed: 9 = October.
const BIRTH_YEAR = 2024; // Mika's birth year
const BIRTH_MONTH = 9;   // October
const BIRTH_DAY = 24;
const BIRTH_HOUR = 19;
const BIRTH_MIN = 32;
const BIRTH_SEC = 0;

// If you prefer forcing a specific timezone, you could compute with Date.UTC,
// but this uses the local timezone (e.g., Asia/Jerusalem) as requested.

const $years = document.getElementById("years");
const $weeks = document.getElementById("weeks");
const $days = document.getElementById("days");
const $hours = document.getElementById("hours");
const $seconds = document.getElementById("seconds");

const birth = new Date(
  BIRTH_YEAR, BIRTH_MONTH, BIRTH_DAY, BIRTH_HOUR, BIRTH_MIN, BIRTH_SEC
);

function tick() {
  const now = new Date();
  
  // Calculate total time difference since birth
  const diffMs = now - birth;
  
  const MS_IN_SEC = 1000;
  const MS_IN_MIN = 60 * MS_IN_SEC;
  const MS_IN_HOUR = 60 * MS_IN_MIN;
  const MS_IN_DAY = 24 * MS_IN_HOUR;
  const MS_IN_WEEK = 7 * MS_IN_DAY;
  const MS_IN_YEAR = 365.25 * MS_IN_DAY; // Account for leap years
  
  // Calculate total values since birth
  const totalYears = diffMs / MS_IN_YEAR;
  const totalWeeks = diffMs / MS_IN_WEEK;
  const totalDays = diffMs / MS_IN_DAY;
  const totalHours = diffMs / MS_IN_HOUR;
  
  // Update UI with total cumulative time
  $years.textContent = totalYears.toFixed(2);
  $weeks.textContent = Math.floor(totalWeeks).toLocaleString();
  $days.textContent = Math.floor(totalDays).toLocaleString();
  $hours.textContent = Math.floor(totalHours).toLocaleString();
  $seconds.textContent = Math.floor(diffMs / MS_IN_SEC).toLocaleString();
}

// Flying hearts functionality
const mikaPhoto = document.getElementById("mika-photo");

function createFlyingHeart(x, y) {
  const heart = document.createElement("div");
  heart.className = "flying-heart";
  heart.textContent = "💖";
  heart.style.left = x + "px";
  heart.style.top = y + "px";
  
  document.body.appendChild(heart);
  
  // Remove heart after animation
  setTimeout(() => {
    if (heart.parentNode) {
      heart.parentNode.removeChild(heart);
    }
  }, 3000);
}

function createMultipleHearts(x, y) {
  // Create many hearts that fly in all directions around the picture
  const heartCount = 15;
  
  for (let i = 0; i < heartCount; i++) {
    setTimeout(() => {
      // Create hearts in a circle around the click point
      const angle = (i / heartCount) * 2 * Math.PI;
      const distance = 80 + Math.random() * 60; // Random distance from center
      
      const offsetX = Math.cos(angle) * distance;
      const offsetY = Math.sin(angle) * distance;
      
      // Add some randomness to make it more natural
      const randomX = offsetX + (Math.random() - 0.5) * 40;
      const randomY = offsetY + (Math.random() - 0.5) * 40;
      
      createFlyingHeart(x + randomX, y + randomY);
    }, i * 80); // Faster creation for more dramatic effect
  }
}

mikaPhoto.addEventListener("click", (e) => {
  createMultipleHearts(e.clientX, e.clientY);
});

// Start
tick();
setInterval(tick, 1000);
