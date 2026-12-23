<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Day 28 - Leaderboard</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', sans-serif; }
    body { background: #fff; color: #333; text-align: center; padding: 30px 15px; }
    h1 { font-weight: 500; margin-bottom: 20px; }
    .form-row { display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }
    input { padding: 10px 12px; border: 1px solid #e5c9c5; border-radius: 3px; width: 165px; outline: none; }
    button.add-btn { background: #e5c9c5; border: none; padding: 10px 20px; cursor: pointer; font-weight: 600; border-radius: 3px; }
    .error { color: #d93025; font-weight: 600; font-size: 0.9rem; min-height: 22px; margin-bottom: 15px; }
    .board { max-width: 780px; margin: 0 auto; display: flex; flex-direction: column; gap: 10px; }
    .player-row { background: #e5c9c5; padding: 14px 20px; display: grid; grid-template-columns: 2fr 1.5fr 1fr 1.5fr; align-items: center; text-align: left; border-radius: 3px; }
    .player-name { font-weight: 600; text-transform: uppercase; }
    .player-date { font-size: 0.72rem; color: #555; }
    .actions { display: flex; gap: 8px; justify-content: flex-end; }
    .circle-btn { width: 34px; height: 34px; border-radius: 50%; border: none; background: #fff; cursor: pointer; font-size: 0.75rem; font-weight: 600; }
    .circle-btn:hover { background: #f3f3f3; }
  </style>
</head>
<body>
  <h1>30 Days Of JavaScript Challenge Leaderboard</h1>
  <div class="form-row">
    <input type="text" id="fname" placeholder="First Name" />
    <input type="text" id="lname" placeholder="Last Name" />
    <input type="text" id="country" placeholder="Country" />
    <input type="number" id="score" placeholder="Player Score" />
    <button class="add-btn" id="add-btn">Add Player</button>
  </div>
  <p class="error" id="error-msg"></p>
  <div class="board" id="board"></div>

  <script>
    let players = [
      { firstName: 'Martha', lastName: 'Yohanes', country: 'Finland', score: 85, date: 'DEC 23, 2026 14:30' },
      { firstName: 'David', lastName: 'Smith', country: 'United Kingdom', score: 80, date: 'DEC 23, 2026 14:35' },
      { firstName: 'John', lastName: 'Doe', country: 'United States', score: 75, date: 'DEC 23, 2026 14:40' }
    ];

    const board = document.getElementById('board');
    const errorMsg = document.getElementById('error-msg');

    function renderBoard() {
      players.sort((a, b) => b.score - a.score);
      board.innerHTML = '';

      players.forEach((p, index) => {
        const row = document.createElement('div');
        row.className = 'player-row';

        row.innerHTML = `
          <div>
            <div class="player-name">${p.firstName} ${p.lastName}</div>
            <div class="player-date">${p.date}</div>
          </div>
          <div>${p.country.toUpperCase()}</div>
          <div>${p.score}</div>
          <div class="actions">
            <button class="circle-btn" onclick="deletePlayer(${index})">🗑</button>
            <button class="circle-btn" onclick="changeScore(${index}, 5)">+5</button>
            <button class="circle-btn" onclick="changeScore(${index}, -5)">-5</button>
          </div>
        `;
        board.appendChild(row);
      });
    }

    function changeScore(index, delta) {
      players[index].score += delta;
      renderBoard();
    }

    function deletePlayer(index) {
      players.splice(index, 1);
      renderBoard();
    }

    document.getElementById('add-btn').addEventListener('click', () => {
      const firstName = document.getElementById('fname').value.trim();
      const lastName = document.getElementById('lname').value.trim();
      const country = document.getElementById('country').value.trim();
      const scoreVal = document.getElementById('score').value.trim();

      if (!firstName || !lastName || !country || scoreVal === '') {
        errorMsg.textContent = 'All fields are required';
        return;
      }

      errorMsg.textContent = '';
      const now = new Date().toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).toUpperCase();
      players.push({ firstName, lastName, country, score: Number(scoreVal), date: now });

      document.getElementById('fname').value = '';
      document.getElementById('lname').value = '';
      document.getElementById('country').value = '';
      document.getElementById('score').value = '';
      renderBoard();
    });

    renderBoard();
  </script>
</body>
</html>
