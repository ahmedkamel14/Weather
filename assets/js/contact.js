let homePage = document.querySelectorAll(".homePage");

for (let i = 0; i < homePage.length; i++) {
    homePage[i].addEventListener("click", () => {
        setTimeout(() => {
            window.location.href = "./index.html";
        }, 500);
    });
    
}