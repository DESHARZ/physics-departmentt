document.addEventListener("DOMContentLoaded", function() {
    document.querySelectorAll('a[href^="#"]').forEach(function(link) {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });
});
document.addEventListener("DOMContentLoaded", function() {
    const statistics = document.querySelectorAll(".hero-stats h2");
    statistics.forEach(function (heading) {
        const finalText = heading.textContent;
        const target = parseInt(finalText.replace(/,/g,""));
        const suffix = finalText.replace(/[0-9,]/g, "");
        let count = 0;
        const timer = setInterval(function () {
            count += target / 60;
            if (count >= target) {
                count = target;
                clearInterval(timer);
            }
            heading.textContent = Math.floor(count).toLocaleString() + suffix;
        }, 30);
    });
});
document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navbar a[href^='#']");
    window.addEventListener("scroll", function() {
        let currentSection = "";
        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });
        navLinks.forEach(function (link) {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }
        });
    });
});
const menuToggle = document.getElementById("menuToggle");
const navbar = document.querySelector(".navbar");
menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("active");
});
navbar.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
    });
});
const messageForm = document.getElementById("messageForm");
if (messageForm) {
    messageForm.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Thank you! Your message has been entered. The form is not connected to email yet.");
        messageForm.reset();
    });
}
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});
backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});