<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>World Countries List — Visualization 2</title>
  <link rel="preconnect" href="https://googleapis.com" />
  <link rel="preconnect" href="https://gstatic.com" crossorigin />
  <link href="https://googleapis.com" rel="stylesheet" />
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Montserrat', sans-serif;
    }

    body {
      background-color: #f4f4f4;
      color: #333;
      text-align: center;
    }

    /* Hero Banner */
    header {
      background: linear-gradient(rgba(18, 32, 56, 0.78), rgba(18, 32, 56, 0.85)),
                  url('https://unsplash.com') center/cover no-repeat;
      color: #ffffff;
      padding: 45px 20px;
    }

    header h1 {
      font-size: 2.3rem;
      letter-spacing: 6px;
      font-weight: 700;
      margin-bottom: 10px;
    }

    .total-count {
      font-size: 1rem;
      font-weight: 500;
      margin-bottom: 6px;
    }

    .search-feedback {
      font-size: 0.9rem;
      color: #ffd166;
      min-height: 20px;
      margin-bottom: 22px;
    }

    /* Filter Buttons */
    .controls {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 20px;
    }

    button {
      background-color: #895be6;
      color: #fff;
      border: none;
      padding: 10px 18px;
      font-size: 0.78rem;
      font-weight: 600;
      letter-spacing: 0.8px;
      border-radius: 3px;
      cursor: pointer;
      transition: background-color 0.2s ease, transform 0.1s ease;
    }

    button:hover {
      background-color: #7142d4;
    }

    button.active {
      background-color: #5628b8;
      box-shadow: 0 0 0 2px #fff;
    }

    /* Search Bar */
    .search-box {
      max-width: 520px;
      margin: 0 auto;
    }

    #search-input {
      width: 100%;
      padding: 12px 20px;
      border-radius: 25px;
      border: none;
      outline: none;
      font-size: 0.95rem;
      text-align: center;
      color: #333;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.25);
    }

    /* Country Cards Grid */
    main {
      max-width: 1100px;
      margin: 30px auto;
      padding: 0 20px;
    }

    .countries-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(165px, 1fr));
      gap: 18px;
    }

    .country-card {
      background: linear-gradient(rgba(28, 45, 74, 0.72), rgba(28, 45, 74, 0.78)),
                  url('https://unsplash.com') center/cover no-repeat;
      color: #fff;
      height: 155px;
      border-radius: 5px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 12px;
      font-weight: 600;
      font-size: 0.9rem;
      letter-spacing: 1px;
      text-transform: uppercase;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
      transition: transform 0.2s ease;
    }

    .country-card:hover {
      transform: translateY(-4px);
    }

    .country-capital {
      font-size: 0.72rem;
      font-weight: 400;
      color: #ffd166;
      margin-top: 6px;
      text-transform: none;
      letter-spacing: 0.3px;
    }
  </style>
</head>
<body>
  <header>
    <h1>WORLD COUNTRIES LIST</h1>
    <p class="total-count" id="total-count">Total Number of countries: 30</p>
    <p class="search-feedback" id="feedback"></p>

    <div class="controls">
      <button id="starts-with-btn" class="active">STARTING WORD</button>
      <button id="includes-btn">SEARCH WITH ANY WORD</button>
      <button id="sort-btn">SORT: A → Z</button>
    </div>

    <div class="search-box">
      <input type="text" id="search-input" placeholder="Search country..." autocomplete="off" />
    </div>
  </header>

  <main>
    <div class="countries-grid" id="countries-container"></div>
  </main>

  <script>
    const countries = [
      { name: 'Afghanistan', capital: 'Kabul' },
      { name: 'Albania', capital: 'Tirana' },
      { name: 'Algeria', capital: 'Algiers' },
      { name: 'Argentina', capital: 'Buenos Aires' },
      { name: 'Australia', capital: 'Canberra' },
      { name: 'Bangladesh', capital: 'Dhaka' },
      { name: 'Brazil', capital: 'Brasília' },
      { name: 'Canada', capital: 'Ottawa' },
      { name: 'China', capital: 'Beijing' },
      { name: 'Denmark', capital: 'Copenhagen' },
      { name: 'Egypt', capital: 'Cairo' },
      { name: 'Ethiopia', capital: 'Addis Ababa' },
      { name: 'Finland', capital: 'Helsinki' },
      { name: 'France', capital: 'Paris' },
      { name: 'Germany', capital: 'Berlin' },
      { name: 'India', capital: 'New Delhi' },
      { name: 'Indonesia', capital: 'Jakarta' },
      { name: 'Italy', capital: 'Rome' },
      { name: 'Japan', capital: 'Tokyo' },
      { name: 'Kenya', capital: 'Nairobi' },
      { name: 'Mexico', capital: 'Mexico City' },
      { name: 'Netherlands', capital: 'Amsterdam' },
      { name: 'Nigeria', capital: 'Abuja' },
      { name: 'Norway', capital: 'Oslo' },
      { name: 'Pakistan', capital: 'Islamabad' },
      { name: 'Russia', capital: 'Moscow' },
      { name: 'South Africa', capital: 'Pretoria' },
      { name: 'Spain', capital: 'Madrid' },
      { name: 'United Kingdom', capital: 'London' },
      { name: 'United States', capital: 'Washington, D.C.' }
    ];

    const container = document.getElementById('countries-container');
    const searchInput = document.getElementById('search-input');
    const startsWithBtn = document.getElementById('starts-with-btn');
    const includesBtn = document.getElementById('includes-btn');
    const sortBtn = document.getElementById('sort-btn');
    const feedback = document.getElementById('feedback');
    const totalCount = document.getElementById('total-count');

    let searchMode = 'startsWith'; // 'startsWith' or 'includes'
    let isAscending = true;

    totalCount.textContent = `Total Number of countries: ${countries.length}`;

    function renderCountries() {
      const query = searchInput.value.trim().toLowerCase();

      let filtered = countries.filter((country) => {
        const nameLower = country.name.toLowerCase();
        return searchMode === 'startsWith'
          ? nameLower.startsWith(query)
          : nameLower.includes(query);
      });

      filtered.sort((a, b) =>
        isAscending
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name)
      );

      // Update search feedback text
      if (query.length > 0) {
        const modeLabel = searchMode === 'startsWith' ? 'start with' : 'contain';
        feedback.textContent = `Countries that ${modeLabel} "${searchInput.value.trim()}" are ${filtered.length}`;
      } else {
        feedback.textContent = '';
      }

      // Render cards in DOM
      container.innerHTML = '';
      filtered.forEach((country) => {
        const card = document.createElement('div');
        card.className = 'country-card';

        const title = document.createElement('span');
        title.textContent = country.name;

        const capital = document.createElement('span');
        capital.className = 'country-capital';
        capital.textContent = country.capital;

        card.appendChild(title);
        card.appendChild(capital);
        container.appendChild(card);
      });
    }

    startsWithBtn.addEventListener('click', () => {
      searchMode = 'startsWith';
      startsWithBtn.classList.add('active');
      includesBtn.classList.remove('active');
      renderCountries();
    });

    includesBtn.addEventListener('click', () => {
      searchMode = 'includes';
      includesBtn.classList.add('active');
      startsWithBtn.classList.remove('active');
      renderCountries();
    });

    sortBtn.addEventListener('click', () => {
      isAscending = !isAscending;
      sortBtn.textContent = isAscending ? 'SORT: A → Z' : 'SORT: Z → A';
      renderCountries();
    });

    searchInput.addEventListener('input', renderCountries);

    renderCountries();
  </script>
</body>
</html>
