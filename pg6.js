// Animate score
function animateToScore(target) {
  let score = 0;
  const scoreEl = document.getElementById("quizScore");
  const interval = setInterval(() => {
    if (score < target) {
      score++;
      scoreEl.textContent = score + "%";
    } else {
      clearInterval(interval);
    }
  }, 30);
}
animateToScore(85);

// Dummy leaderboard data
const leaderboard = [
  { rank: 1, name: "Om", readiness: 92 },
  { rank: 2, name: "Aarav", readiness: 88 },
  { rank: 3, name: "Meera", readiness: 84 },
  { rank: 4, name: "Ravi", readiness: 80 },
  { rank: 5, name: "Ananya", readiness: 78 },
  { rank: 6, name: "Karan", readiness: 75 },
];

const leaderboardTable = document.getElementById("leaderboardData");
const currentUser = "Om";

leaderboard.forEach(player => {
  const row = document.createElement("tr");
  if (player.name === currentUser) row.classList.add("highlight-row");
  row.innerHTML = `
    <td>${player.rank}</td>
    <td>${player.name}</td>
    <td>${player.readiness}%</td>
  `;
  leaderboardTable.appendChild(row);
});

// Badge unlocking logic
const badges = document.querySelectorAll(".badge img");
const unlockBtn = document.getElementById("unlockBtn");
let unlockedCount = 0;

unlockBtn.addEventListener("click", () => {
  if (unlockedCount < badges.length) {
    const badge = badges[unlockedCount].parentElement;
    badge.classList.remove("locked");
    badge.classList.add("unlocked");
    unlockedCount++;
  } else {
    alert("🎉 All badges unlocked!");
  }
});

