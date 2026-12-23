//countries.js

//dom_miniproject_keycode

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Keyboard Keycode Detector</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      height: 100vh;
      margin: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      background-color: #ffffff;
    }
    .key-banner {
      padding: 20px 60px;
      font-size: 36px;
      font-weight: bold;
      color: #444;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      border-radius: 6px;
      margin-bottom: 30px;
    }
    .key-name {
      color: #21bf73;
    }
    .keycode-box {
      display: none;
      width: 140px;
      height: 160px;
      justify-content: center;
      align-items: center;
      font-size: 56px;
      font-weight: bold;
      color: #21bf73;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      border-radius: 6px;
    }
  </style>
</head>
<body>
  <div class="key-banner" id="banner">Press any keyboard key</div>
  <div class="keycode-box" id="keycode-box"></div>

  <script>
    const banner = document.getElementById('banner');
    const keycodeBox = document.getElementById('keycode-box');

    document.addEventListener('keydown', (e) => {
      // Handle Spacebar so it displays "Space" instead of an empty blank
      const keyLabel = e.key === ' ' ? 'Space' : e.key;

      banner.innerHTML = `You pressed <span class="key-name">${keyLabel}</span>`;
      keycodeBox.style.display = 'flex';
      keycodeBox.textContent = e.keyCode;
    });
  </script>
</body>
</html>


Output:
+-----------------------------------------------------------------------+

|          30 DAYS OF JAVASCRIPT: DAY 23 - KEYCODE DETECTOR             |
+-----------------------------------------------------------------------+

|                                                                       |
|  INITIAL STATE (Before any key press):                                |
|  +-----------------------------------------------------------------+  |
|  |                    Press any keyboard key                       |  |
|  +-----------------------------------------------------------------+  |
|                                                                       |
|                           |  User presses a key                       |
|                           v  (document.addEventListener('keydown'))   |
|                                                                       |
|  ACTIVE STATE (e.g., pressing 'a' or 'Enter'):                        |
|  +-----------------------------------------------------------------+  |
|  |                     You pressed [ a ]                           |  |
|  +-----------------------------------------------------------------+  |
|                                                                       |
|                        +-------------------+                          |
|                        |                   |                          |
|                        |        65         |  <-- (e.keyCode /        |
|                        |                   |       e.key.charCodeAt)  |
|                        +-------------------+                          |
|                                                                       |
+-----------------------------------------------------------------------+

+-----------------------------------------------------------------------+

|                       EVENT OBJECT PROPERTIES                         |
+-----------------------+-----------------------+-----------------------+

| Key Pressed           | e.key                 | e.keyCode             |
+-----------------------+-----------------------+-----------------------+

| 'a'                   | "a"                   | 65                    |
| 'Space'               | " " (Show "Space")    | 32                    |
| 'Enter'               | "Enter"               | 13                    |
| 'ArrowUp'             | "ArrowUp"             | 38                    |
+-----------------------+-----------------------+-----------------------+



  //dom_min_project_number_generator

  <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Interactive Number Generator</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      text-align: center;
      margin: 20px;
    }
    h1 {
      color: #21bf73;
      margin-bottom: 4px;
    }
    p {
      margin: 4px 0;
    }
    .controls {
      margin: 20px auto;
      max-width: 650px;
      text-align: left;
    }
    .error-msg {
      color: #fd5e53;
      font-size: 13px;
      min-height: 18px;
      margin-bottom: 6px;
    }
    .input-row {
      display: flex;
      gap: 10px;
    }
    input {
      flex: 1;
      padding: 10px 14px;
      font-size: 15px;
      border: 1.5px solid #21bf73;
      outline: none;
    }
    button {
      padding: 10px 20px;
      font-size: 15px;
      background-color: #21bf73;
      color: white;
      border: none;
      cursor: pointer;
    }
    button:hover {
      background-color: #1aa360;
    }
    .grid-container {
      display: grid;
      grid-template-columns: repeat(9, 1fr);
      gap: 6px;
      max-width: 750px;
      margin: 20px auto;
    }
    .number-box {
      padding: 14px 0;
      color: white;
      font-size: 22px;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <h1>Number Generator</h1>
  <p>30DaysOfJavaScript:DOM Day 3</p>
  <p>Author: Asabeneh Yetayeh</p>

  <div class="controls">
    <div class="error-msg" id="error-msg"></div>
    <div class="input-row">
      <input type="text" id="num-input" placeholder="Generate more numbers..." />
      <button id="generate-btn">Generate numbers</button>
    </div>
  </div>

  <div class="grid-container" id="grid"></div>

  <script>
    const input = document.getElementById('num-input');
    const btn = document.getElementById('generate-btn');
    const errorMsg = document.getElementById('error-msg');
    const grid = document.getElementById('grid');

    const isPrime = (n) => {
      if (n < 2) return false;
      for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
      }
      return true;
    };

    const generateNumbers = (count) => {
      grid.innerHTML = ''; // Clear previous numbers
      for (let i = 0; i < count; i++) {
        const box = document.createElement('div');
        box.className = 'number-box';
        box.textContent = i;

        if (isPrime(i)) {
          box.style.backgroundColor = '#fd5e53'; // Red
        } else if (i % 2 === 0) {
          box.style.backgroundColor = '#21bf73'; // Green
        } else {
          box.style.backgroundColor = '#fddb3a'; // Yellow
        }
        grid.appendChild(box);
      }
    };

    // Render default 0–50 on initial page load
    generateNumbers(51);

    btn.addEventListener('click', () => {
      const raw = input.value.trim();

      if (raw === '') {
        errorMsg.textContent = 'Enter number value on the input field to generate numbers';
        return;
      }
      if (isNaN(raw) || Number(raw) <= 0) {
        errorMsg.textContent = 'Input value must be a number';
        return;
      }

      errorMsg.textContent = '';
      generateNumbers(Number(raw));
    });
  </script>
</body>
</html>


Output:

+-----------------------------------------------------------------------+

|       30 DAYS OF JAVASCRIPT: DAY 23 - INTERACTIVE NUMBER GENERATOR    |
+-----------------------------------------------------------------------+

|                                                                       |
|                          Number Generator                             |
|                     30DaysOfJavaScript:DOM Day 3                      |
|                       Author: Asabeneh Yetayeh                        |
|                                                                       |
|  [ Enter a number value on the input field to generate numbers ] <-- (Red Error)

|  +----------------------------------------+  +---------------------+  |
|  | Generate more numbers...               |  |  Generate numbers   |  |
|  +----------------------------------------+  +---------------------+  |
|                                                                       |
|  +-------+-------+-------+-------+-------+-------+-------+-------+    |
|  |  [0]  |  {1}  |  <2>  |  <3>  |  [4]  |  <5>  |  [6]  |  <7>  |    |
|  +-------+-------+-------+-------+-------+-------+-------+-------+    |
|  |  [8]  |  {9}  |  [10] |  <11> |  [12] |  <13> |  [14] |  {15} |    |
|  +-------+-------+-------+-------+-------+-------+-------+-------+    |
|                                                                       |
|  Color Rules: [n] = Green (Even) | {n} = Yellow (Odd) | <n> = Red (Prime)
+-----------------------------------------------------------------------+

+-----------------------------------------------------------------------+

|                        INPUT VALIDATION CASES                         |
+-------------------------------+---------------------------------------+

| Input Value                   | Behavior                              |
+-------------------------------+---------------------------------------+

| Empty ("")                    | Show red warning: "Enter number value |
|                               | on the input field to generate numbers"|
| Non-numeric ("abc", "-5")     | Show red warning: "Input value must   |
|                               | be a number"                          |
| Valid positive number (e.g.50)| Clear error & previous grid, render   |
|                               | 0 through 49 in 8 or 9 columns        |
+-------------------------------+---------------------------------------+


  
