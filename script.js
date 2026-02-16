const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        toggleBtn.textContent = "Mode Clair";
    } else {
        toggleBtn.textContent = "Mode Sombre";
    }
});
