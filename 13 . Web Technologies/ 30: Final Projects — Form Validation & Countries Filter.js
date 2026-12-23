<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Day 30 - Validating Web Forms</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', sans-serif; }
    body { background: #f9f9f9; padding: 35px 15px; }
    .container { max-width: 520px; margin: 0 auto; background: #fff; padding: 30px; border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,0.08); }
    h1 { text-align: center; margin-bottom: 22px; font-size: 1.6rem; color: #333; }
    .field { margin-bottom: 16px; }
    label { display: block; font-weight: 600; margin-bottom: 6px; font-size: 0.9rem; }
    input { width: 100%; padding: 10px 12px; border: 2px solid #ccc; border-radius: 4px; outline: none; font-size: 0.95rem; }
    input.valid { border-color: #28a745; }
    input.invalid { border-color: #dc3545; }
    .hint { color: #e0911e; font-size: 0.8rem; font-weight: 600; margin-top: 5px; display: none; }
    input.invalid + .hint { display: block; }
    button { width: 100%; padding: 12px; background: #444; color: #fff; border: none; border-radius: 4px; font-size: 1rem; font-weight: 600; cursor: pointer; margin-top: 8px; }
    button.ready { background: #28a745; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Validating Web Forms</h1>
    <form id="signup-form" novalidate>
      <div class="field">
        <label>First Name</label>
        <input type="text" id="firstName" placeholder="First Name" />
        <p class="hint">First name must be alphanumeric and contain 3 - 16 characters</p>
      </div>
      <div class="field">
        <label>Last Name</label>
        <input type="text" id="lastName" placeholder="Last Name" />
        <p class="hint">Last name must be alphanumeric and contain 3 - 16 characters</p>
      </div>
      <div class="field">
        <label>Email</label>
        <input type="email" id="email" placeholder="Email" />
        <p class="hint">Email must be a valid address, e.g. example@example.com</p>
      </div>
      <div class="field">
        <label>Password</label>
        <input type="password" id="password" placeholder="Password" />
        <p class="hint">Password must be alphanumeric (@, _ and - are also allowed) and 6 - 20 characters</p>
      </div>
      <div class="field">
        <label>Telephone</label>
        <input type="text" id="telephone" placeholder="Telephone" />
        <p class="hint">A valid Telephone number (11 digits and 333-333-3334)</p>
      </div>
      <div class="field">
        <label>Your bio</label>
        <input type="text" id="bio" placeholder="Bio" />
        <p class="hint">Bio must contain only lowercase letters, underscores, hyphens and be 8 - 50 characters</p>
      </div>
      <button type="submit" id="submit-btn">Submit</button>
    </form>
  </div>

  <script>
    const patterns = {
      firstName: /^[a-zA-Z0-9]{3,16}$/,
      lastName: /^[a-zA-Z0-9]{3,16}$/,
      email: /^([a-zA-Z0-9._-]+)@([a-zA-Z0-9-]+)\.([a-z]{2,8})(\.[a-z]{2,8})?$/,
      password: /^[\w@-]{6,20}$/,
      telephone: /^(\d{11}|\d{3}-\d{3}-\d{4})$/,
      bio: /^[a-z_-]{8,50}$/
    };

    const inputs = document.querySelectorAll('input');
    const submitBtn = document.getElementById('submit-btn');

    function validate(field, regex) {
      if (regex.test(field.value)) {
        field.className = 'valid';
      } else {
        field.className = 'invalid';
      }
      const allValid = Array.from(inputs).every((inp) => inp.classList.contains('valid'));
      submitBtn.classList.toggle('ready', allValid);
    }

    inputs.forEach((input) => {
      input.addEventListener('input', (e) => {
        validate(e.target, patterns[e.target.id]);
      });
    });

    document.getElementById('signup-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (submitBtn.classList.contains('ready')) {
        alert('Form validated and submitted successfully!');
      }
    });
  </script>
</body>
</html>
