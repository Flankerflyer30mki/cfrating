const ctx = document.getElementById("ratingChart");

const colors = ["#ff4d4f", "#1890ff", "#5bac33", "#fa8c16", "#722ed1"];

let users = [];

const chart = new Chart(ctx, {
  type: "line",

  data: {
    labels: [],
    datasets: [],
  },

  options: {
    responsive: true,

    plugins: {
      legend: {
        labels: {
          color: "white",
        },
      },
    },

    scales: {
      x: {
        ticks: {
          color: "white",
        },
      },

      y: {
        ticks: {
          color: "white",
        },
      },
    },
  },
});

async function addUser() {
  const input = document.getElementById("handleInput");

  const handle = input.value.trim();

  if (!handle) return;

  const exists = users.find(
    (u) => u.handle.toLowerCase() === handle.toLowerCase(),
  );

  if (exists) {
    showError("User already added");
    return;
  }

  try {
    clearError();

    const response = await fetch(
      `https://codeforces.com/api/user.rating?handle=${handle}`,
    );

    const data = await response.json();

    if (data.status !== "OK") {
      showError("Invalid handle");
      return;
    }

    const ratings = data.result.map((contest) => contest.newRating);

    const user = {
      handle,
      ratings,
      current: ratings[ratings.length - 1],
      peak: Math.max(...ratings),
      contests: ratings.length,
      color: colors[users.length % colors.length],
    };

    users.push(user);

    updateChart();

    renderCards();

    input.value = "";
  } catch (err) {
    showError("Something went wrong");
  }
}

function updateChart() {
  chart.data.datasets = [];

  let maxContests = 0;

  users.forEach((user) => {
    maxContests = Math.max(maxContests, user.ratings.length);

    chart.data.datasets.push({
      label: user.handle,
      data: user.ratings,
      borderColor: user.color,
      borderWidth: 3,
      fill: false,
      tension: 0.3,
    });
  });

  chart.data.labels = Array.from({ length: maxContests }, (_, i) => i + 1);

  chart.update();
}

function renderCards() {
  const cards = document.getElementById("cards");

  cards.innerHTML = "";

  users.forEach((user) => {
    cards.innerHTML += `
      <div class="card">

        <div style="
          display:flex;
          justify-content:space-between;
          align-items:center;
        ">

          <h2 style="color:${user.color}">
            ${user.handle}
          </h2>

          <button
            onclick="removeUser('${user.handle}')"
            style="
              background:#7f1d1d;
              padding:8px 12px;
            "
          >
            Remove
          </button>

        </div>

        <div class="stat">
          <div class="stat-title">Current Rating</div>
          <div>${user.current}</div>
        </div>

        <div class="stat">
          <div class="stat-title">Peak Rating</div>
          <div>${user.peak}</div>
        </div>

        <div class="stat">
          <div class="stat-title">Contests Played</div>
          <div>${user.contests}</div>
        </div>

      </div>
    `;
  });
}

function removeUser(handle) {
  users = users.filter((user) => user.handle !== handle);

  updateChart();

  renderCards();
}
function showError(message) {
  document.getElementById("error").innerText = message;
}

function clearError() {
  document.getElementById("error").innerText = "";
}
