+-----------------------------------------------------------------------+

|          30 DAYS OF JAVASCRIPT: DAY 24 - SOLAR SYSTEM PROJECT         |
+-----------------------------------------------------------------------+

|                                                                       |
|                Calculate a weight of an object on a planet            |
|                                                                       |
|  +-----------------------+  +-------------------+  +---------------+  |
|  | Mass in Kilogram      |  | --select planet-- |  | Calculate     |  |
|  +-----------------------+  +-------------------+  | weight        |  |
|                                                    +---------------+  |
|  +-----------------------------------------------------------------+  |
|  |                                                                 |  |
|  |       (  PLANET  )       +-----------------------------------+  |  |
|  |      (   IMAGE    )      | The weight of the object on EARTH |  |  |
|  |       (          )       |             ( 98.10 N )           |  |  |
|  |                          +-----------------------------------+  |  |
|  +-----------------------------------------------------------------+  |
|                                                                       |
+-----------------------------------------------------------------------+

+-----------------------------------------------------------------------+

|                 SURFACE GRAVITY VALUES (m/s^2)                        |
+---------------+---------------+---------------+-----------------------+

| Body          | Gravity (g)   | Body          | Gravity (g)           |
+---------------+---------------+---------------+-----------------------+

| Mercury       | 3.70          | Saturn        | 10.44                 |
| Venus         | 8.87          | Uranus        | 8.69                  |
| Earth         | 9.81          | Neptune       | 11.15                 |
| Moon          | 1.62          | Pluto         | 0.62                  |
| Mars          | 3.71          | Jupiter       | 24.79                 |
+---------------+---------------+---------------+-----------------------+
* Formula: Weight (Newtons) = Mass (kg) * Surface Gravity (m/s^2)







<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Solar System: Weight Calculator</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #0b0d17 url('https://githubusercontent.com') center/cover fixed;
      color: white;
      text-align: center;
      margin: 0;
      padding: 30px 15px;
    }
    h1 {
      font-size: 36px;
      text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.8);
      margin-bottom: 25px;
    }
    .controls {
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 30px;
    }
    input, select, button {
      padding: 10px 14px;
      font-size: 15px;
      border-radius: 4px;
      border: none;
    }
    input {
      width: 200px;
    }
    select {
      width: 180px;
      color: #444;
    }
    button {
      background-color: rgba(150, 150, 150, 0.75);
      color: white;
      font-weight: bold;
      cursor: pointer;
    }
    button:hover {
      background-color: rgba(180, 180, 180, 0.9);
    }
    .result-container {
      max-width: 850px;
      margin: 0 auto;
      padding: 40px 20px;
      background-color: rgba(255, 255, 255, 0.12);
      border-radius: 6px;
      display: flex;
      justify-content: space-around;
      align-items: center;
      flex-wrap: wrap;
      gap: 20px;
    }
    .planet-img {
      width: 260px;
      height: auto;
    }
    .info-card {
      background-color: rgba(255, 255, 255, 0.15);
      padding: 25px 35px;
      border-radius: 6px;
      font-size: 20px;
    }
    .weight-badge {
      display: inline-flex;
      justify-content: center;
      align-items: center;
      width: 110px;
      height: 110px;
      margin-top: 15px;
      border-radius: 50%;
      background-color: rgba(255, 255, 255, 0.2);
      font-size: 22px;
      font-weight: bold;
    }
    .message-box {
      background-color: rgba(255, 255, 255, 0.15);
      padding: 16px 40px;
      font-size: 18px;
      border-radius: 4px;
    }
  </style>
</head>
<body>
  <h1>Calculate a weight of an object on a planet</h1>

  <div class="controls">
    <input type="text" id="mass" placeholder="Mass in Kilogram" />
    <select id="planet">
      <option value="">--select planet--</option>
      <option value="mercury">MERCURY</option>
      <option value="venus">VENUS</option>
      <option value="earth">EARTH</option>
      <option value="moon">MOON</option>
      <option value="mars">MARS</option>
      <option value="jupiter">JUPITER</option>
      <option value="saturn">SATURN</option>
      <option value="uranus">URANUS</option>
      <option value="neptune">NEPTUNE</option>
      <option value="pluto">PLUTO</option>
    </select>
    <button id="calc-btn">Calculate weight</button>
  </div>

  <div class="result-container" id="display">
    <img
      class="planet-img"
      src="https://githubusercontent.com"
      alt="Earth"
    />
  </div>

  <script>
    const baseImgUrl =
      'https://githubusercontent.com';

    const planetGravity = {
      mercury: { gravity: 3.7, img: 'mercury.png' },
      venus: { gravity: 8.87, img: 'venus.png' },
      earth: { gravity: 9.81, img: 'earth.png' },
      moon: { gravity: 1.62, img: 'moon.png' },
      mars: { gravity: 3.71, img: 'mars.png' },
      jupiter: { gravity: 24.79, img: 'jupiter.png' },
      saturn: { gravity: 10.44, img: 'saturn.png' },
      uranus: { gravity: 8.69, img: 'uranus.png' },
      neptune: { gravity: 11.15, img: 'neptune.png' },
      pluto: { gravity: 0.62, img: 'pluto.png' }
    };

    const massInput = document.getElementById('mass');
    const planetSelect = document.getElementById('planet');
    const calcBtn = document.getElementById('calc-btn');
    const display = document.getElementById('display');

    calcBtn.addEventListener('click', () => {
      const rawMass = massInput.value.trim();
      const selectedPlanet = planetSelect.value;

      if (rawMass === '' || isNaN(rawMass) || Number(rawMass) <= 0) {
        display.innerHTML = `<div class="message-box">Mass is required</div>`;
        return;
      }

      if (!selectedPlanet) {
        display.innerHTML = `<div class="message-box">You did not choose a planet yet</div>`;
        return;
      }

      const data = planetGravity[selectedPlanet];
      const weight = (Number(rawMass) * data.gravity).toFixed(2);

      display.innerHTML = `
        <img class="planet-img" src="${baseImgUrl}${data.img}" alt="${selectedPlanet}" />
        <div class="info-card">
          <div>The weight of the object on <strong>${selectedPlanet.toUpperCase()}</strong></div>
          <div class="weight-badge">${weight} N</div>
        </div>
      `;
    });
  </script>
</body>
</html>
