console.log('sdjksdjsdjk')
function togglePassword() {
    var x = document.getElementById("password");
    x.type = (x.type === "password") ? "text" : "password";
}
function toggleTheme() {
    document.body.classList.toggle("dark");
}
  // Время бездействия в миллисекундах (0.5 минуты)
  const INACTIVITY_TIME = 30 * 1000 * 1; 

  let inactivityTimer;

  function resetTimer() {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(logoutUser, INACTIVITY_TIME);
  }

  function logoutUser() {
    window.location.href = '/logout';
  }

  // События, которые считаются активностью пользователя
  ['mousemove', 'keydown', 'scroll', 'click', 'touchstart'].forEach(event => {
    document.addEventListener(event, resetTimer, false);
  });

  // Запуск таймера при загрузке страницы
  resetTimer();

