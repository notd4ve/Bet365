export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validateUsername = (username) => {
  return username.length >= 3 && username.length <= 20;
};

export const validateScore = (score) => {
  const num = parseInt(score);
  return !isNaN(num) && num >= 0 && num <= 20;
};


<script type="module" src="/src/main.jsx"></script>