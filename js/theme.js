const savedTheme = localStorage.getItem("theme");

if (savedTheme  === "dark" || savedTheme === "light"){
  document.documentElement.dataset.theme = savedTheme;
}



const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  const nextTheme = isDark ? "light" : "dark";
  
  document.documentElement.dataset.theme = nextTheme;
  document.documentElement.classList.add("theme-ready");
  localStorage.setItem("theme", nextTheme);
})