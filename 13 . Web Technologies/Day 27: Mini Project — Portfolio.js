<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Day 27 - Portfolio</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', sans-serif; }
    body { background: #fafafa; color: #333; padding: 40px 20px; }
    .container { max-width: 850px; margin: 0 auto; }
    h1 { font-size: 3rem; letter-spacing: 6px; font-weight: 400; margin-bottom: 20px; }
    .role-banner { background: #eddfde; padding: 22px 25px; border-radius: 4px; font-size: 1.3rem; margin-bottom: 25px; display: flex; align-items: center; gap: 12px; }
    .role-text { font-weight: 600; color: #222; transition: opacity 0.4s ease; }
    .bio { line-height: 1.7; font-size: 1rem; margin-bottom: 30px; color: #444; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-bottom: 30px; }
    .card { background: #fff; border: 1px solid #e5e5e5; padding: 35px 20px; text-align: center; font-weight: 600; letter-spacing: 1px; border-radius: 4px; transition: transform 0.2s, background 0.2s; }
    .card:hover { background: #eddfde; transform: scale(1.03); }
    .tech-line { font-size: 1.1rem; }
    .tech-word { font-size: 1.8rem; font-weight: 700; transition: color 0.3s; }
  </style>
</head>
<body>
  <div class="container">
    <h1>ASABENEH YETAYEH</h1>
    <div class="role-banner">
      <span id="role-icon">🔥</span>
      <span class="role-text" id="role-title">Motivational Speaker</span>
    </div>
    <p class="bio">
      I am an instructor, developer, motivator, and content creator. I love educating people and creating educational materials using HTML, CSS, JavaScript, React, Redux, Node.js, and Python.
    </p>
    <div class="cards">
      <div class="card">JAVASCRIPT FOR EVERYONE</div>
      <div class="card">30DAYS OF PYTHON</div>
      <div class="card">30DAYS OF JAVASCRIPT</div>
    </div>
    <p class="tech-line">The technologies I teach <span class="tech-word" id="tech-name">JAVASCRIPT</span></p>
  </div>

  <script>
    const roles = [
      { icon: '🔥', title: 'Motivational Speaker' },
      { icon: '💻', title: 'Programmer' },
      { icon: '📚', title: 'Educator' },
      { icon: '🌱', title: 'Content Creator' }
    ];
    const techs = [
      { name: 'JAVASCRIPT', color: '#f0db4f' },
      { name: 'REACT', color: '#61dafb' },
      { name: 'PYTHON', color: '#3776ab' },
      { name: 'NODE.JS', color: '#68a063' },
      { name: 'HTML5', color: '#e34c26' }
    ];

    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % roles.length;
      document.getElementById('role-icon').textContent = roles[idx].icon;
      document.getElementById('role-title').textContent = roles[idx].title;

      const tech = techs[idx % techs.length];
      const techEl = document.getElementById('tech-name');
      techEl.textContent = tech.name;
      techEl.style.color = tech.color;
    }, 2000);
  </script>
</body>
</html>
