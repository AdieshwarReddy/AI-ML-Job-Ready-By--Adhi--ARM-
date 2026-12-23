<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Day 29 - Animating Characters</title>
  <link href="https://googleapis.com" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { height: 100vh; display: flex; align-items: center; justify-content: center; padding: 40px; transition: background-color 0.8s ease; }
    #text-box { font-size: 4.5rem; font-weight: 700; letter-spacing: 8px; line-height: 1.3; text-transform: uppercase; }
    span { display: inline-block; transition: color 0.6s ease; }
  </style>
</head>
<body>
  <div id="text-box"></div>

  <script>
    const phrase = '30 DAYS OF JAVASCRIPT CHALLENGE 2026 ASABENEH YETAYEH';
    const fonts = ['Montserrat', 'Lato', 'Oswald', 'Raleway', 'Aldrich'];
    const textBox = document.getElementById('text-box');

    function randomColor() {
      return `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
    }

    function animateText() {
      document.body.style.backgroundColor = randomColor();
      textBox.style.fontFamily = fonts[Math.floor(Math.random() * fonts.length)];
      textBox.innerHTML = '';

      for (const char of phrase) {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.color = randomColor();
        textBox.appendChild(span);
      }
    }

    animateText();
    setInterval(animateText, 2500);
  </script>
</body>
</html>
