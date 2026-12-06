const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");
const themeButton = document.getElementById("themeButton");

welcomeButton.addEventListener("click", () => {
    welcomeMessage.textContent = "أهلًا وسهلًا بك في بحث التجارة الإلكترونية، نتمنى لك قراءة ممتعة!";
});

themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.textContent = isDark ? "العودة إلى الألوان الأصلية" : "تغيير لون الصفحة";
});
