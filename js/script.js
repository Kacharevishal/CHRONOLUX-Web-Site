// ======================================
// PRELOADER
// ======================================

window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    gsap.to(preloader, {
        opacity: 0,
        duration: 1,
        delay: 0.5,
        onComplete: () => {
            preloader.style.display = "none";
        }
    });

});

// ======================================
// HEADER SCROLL EFFECT
// ======================================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("header-scrolled");
    } else {
        header.classList.remove("header-scrolled");
    }

});

// ======================================
// MOBILE MENU
// ======================================

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {

    navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");

});

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });

});

// ======================================
// THEME TOGGLE
// ======================================

const themeBtn = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    updateThemeIcon();
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        localStorage.setItem("theme", "light");

    } else {

        localStorage.setItem("theme", "dark");

    }

    updateThemeIcon();

});

function updateThemeIcon() {

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("light-mode")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

}

// ======================================
// GSAP SETUP
// ======================================

gsap.registerPlugin(ScrollTrigger);

// ======================================
// HERO ANIMATION
// ======================================

const heroTimeline = gsap.timeline();

heroTimeline

.from(".hero-subtitle", {
    y: 40,
    opacity: 0,
    duration: 1
})

.from(".hero h1", {
    y: 80,
    opacity: 0,
    duration: 1.2
}, "-=0.6")

.from(".hero p", {
    y: 40,
    opacity: 0,
    duration: 1
}, "-=0.7")

.from(".hero-buttons", {
    y: 30,
    opacity: 0,
    duration: 1
}, "-=0.6")

.from(".scroll-indicator", {
    opacity: 0,
    duration: 1
}, "-=0.5");

// ======================================
// HERO PARALLAX
// ======================================

gsap.to(".hero-video", {

    scale: 1.15,

    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }

});

// ======================================
// SECTION REVEALS
// ======================================

gsap.utils.toArray(".section").forEach(section => {

    gsap.from(section, {

        opacity: 0,
        y: 80,

        duration: 1.2,

        scrollTrigger: {

            trigger: section,
            start: "top 80%"

        }

    });

});

// ======================================
// COLLECTION CARD ANIMATIONS
// ======================================

gsap.utils.toArray(".collection-card").forEach((card, index) => {

    gsap.from(card, {

        opacity: 0,
        y: 80,

        duration: 1,

        delay: index * 0.1,

        scrollTrigger: {

            trigger: card,
            start: "top 85%"

        }

    });

});

// ======================================
// PARTNER ANIMATION
// ======================================

gsap.utils.toArray(".partner-card").forEach((card, index) => {

    gsap.from(card, {

        opacity: 0,
        y: 80,

        duration: 1,

        delay: index * 0.15,

        scrollTrigger: {

            trigger: card,
            start: "top 85%"

        }

    });

});

// ======================================
// NEWS CARDS
// ======================================

gsap.utils.toArray(".news-card").forEach((card, index) => {

    gsap.from(card, {

        opacity: 0,
        y: 60,

        duration: 1,

        delay: index * 0.15,

        scrollTrigger: {

            trigger: card,
            start: "top 85%"

        }

    });

});

// ======================================
// COUNTER ANIMATION
// ======================================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = Number(counter.dataset.target);

            let current = 0;

            const increment = target / 100;

            const updateCounter = () => {

                current += increment;

                if (current < target) {

                    counter.innerText =
                        Math.floor(current).toLocaleString();

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.innerText =
                        target.toLocaleString();

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

// ======================================
// SWIPER
// ======================================

const watchSwiper = new Swiper(".watchSwiper", {

    loop: true,

    speed: 1000,

    centeredSlides: true,

    autoplay: {
        delay: 3500,
        disableOnInteraction: false
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    },

    breakpoints: {

        320: {
            slidesPerView: 1
        },

        768: {
            slidesPerView: 1
        },

        1024: {
            slidesPerView: 1
        }

    }

});

// ======================================
// ACTIVE NAVIGATION
// ======================================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${current}`
        ) {
            link.classList.add("active");
        }

    });

});

// ======================================
// BUTTON MAGNETIC EFFECT
// ======================================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("mousemove", e => {

        const rect = button.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(button, {

            x: x * 0.15,
            y: y * 0.15,

            duration: 0.3

        });

    });

    button.addEventListener("mouseleave", () => {

        gsap.to(button, {

            x: 0,
            y: 0,

            duration: 0.5

        });

    });

});

// ======================================
// NEWSLETTER FORM
// ======================================

const newsletterForm =
    document.querySelector(".newsletter form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", e => {

        e.preventDefault();

        const email =
            newsletterForm.querySelector("input").value;

        if (!email) {

            alert("Please enter your email.");

            return;
        }

        alert("Thank you for subscribing!");

        newsletterForm.reset();

    });

}

// ======================================
// SMOOTH FADE FOR IMAGES
// ======================================

document.querySelectorAll("img").forEach(img => {

    img.addEventListener("load", () => {

        img.style.opacity = "1";

    });

});

// ======================================
// CONSOLE SIGNATURE
// ======================================

console.log(
`
=========================================
 CHRONOLUX
 Luxury Watch Experience
 Built with HTML CSS JS GSAP Swiper
=========================================
`
);

