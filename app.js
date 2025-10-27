// GSAP plugins are already loaded via CDN in the HTML file
const gsap = window.gsap // Declare gsap variable
const ScrollTrigger = window.ScrollTrigger // Declare ScrollTrigger variable

// Theme Management
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme perference or default to "dark"
const currentTheme = localStorage.getItem("theme") || "dark";
body.setAttribute("data-theme", currentTheme);

themeToggle.addEventListener("click", () => {
    const currentTheme = body.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    body.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);

    // Animate theme toggle 
    gsap.to(themeToggle, {
        scale: 0.9,
        duration: 0.3,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut"
    })
})

// Mobile Menu Management
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    mobileMenu.classList.toggle("active");


    // Prevent Body Scrolling when menu is active
    if (mobileMenu.classList.contains("active")) {
        body.style.overflow = "hidden";
    } else {
        body.style.overflow = "";
    }
})

// Loading Animation 
function initLoader() {
    const loader = document.querySelector(".loader");
    const loaderText = document.querySelector(".loader-text");
    const loaderprogress = document.querySelector(".loader-progress");

    // animation loader text
    gsap.to(loaderText, {
        opacity: 1,
        duration: 0.7,
        ease: "power2.out"
    });

    // animation progress bar
    gsap.to(loaderprogress, {
        width: "100%",
        duration: 2,
        ease: "power2.inOut",
        onComplete: () => {
            gsap.to(loader, {
                opacity: 0,
                duration: 0.7,
                onComplete: () => {
                    loader.style.display = "none"
                    initAnimations()
                }
            })
        }

    })

}

// initialize loader on page load 
window.addEventListener("load", initLoader);


// custom cursor only desktop
if (window.innerWidth > 768) {
    const cursor = document.querySelector(".cursor")
    const cursorFollower = document.querySelector(".cursor-follower")


    document.addEventListener("mousemove", (e) => {
        gsap.to(cursor, {
            x: e.clientX - 10,
            y: e.clientY - 10,
            duration: 0.1
        })

        gsap.to(cursorFollower, {
            x: e.clientX - 20,
            y: e.clientY - 20,
            duration: 0.2,
        })
    })
}

// initialize all animations 
function initAnimations() {
    // Navigation animation
    gsap.to("nav", {
        y: 0,
        duration: 1,
        ease: "power3.out"
    })

    // Prifile animation
    const profileT1 = gsap.timeline()
    profileT1
        .to(".profile-title", {
            opacity: 1,
            filter: "blur(0px)",
            y:0,
            duration: 1.2,
            ease: "power3.out",
        })

         .to(".profile-subtitle", {
            opacity: 1,
            filter: "blur(0px)",
            y:0,
            duration: 0.8,
            ease: "power3.out",
        }, "-=0.5")

        .to(".profile-description", {
            opacity: 1,
            filter: "blur(0px)",
            y:0,
            duration: 0.8,
            ease: "power3.out",
        }, "-=0.3")

        .to(".cta-button", {
            opacity: 1,
            filter: "blur(0px)",
            y:0,
            duration: 0.8,
            ease: "power3.out",
        }, "-=0.3")
        .to(".social-icons a", {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.2, 
        }, "-=0.5");
}
  
function opentab(tabname, event) {
    var tablinks = document.getElementsByClassName("tab-links");
    var tabcontents = document.getElementsByClassName("tab-contents");
    
        for(var tablink of tablinks){
            tablink.classList.remove("active-links");
        }
        for(var tabcontent of tabcontents){
            tabcontent.classList.remove("active-tab");
        }
        event.currentTarget.classList.add("active-links");
        document.getElementById(tabname).classList.add("active-tab");
}

const carousel = document.querySelector('.carousel');
const cards = document.querySelectorAll('.card');
const count = cards.length;
const angle = 360 / count;
const radius = 300;

// Position cards around a circle
cards.forEach((card, i) => {
  const theta = i * angle;
  card.style.transform = `rotateY(${theta}deg) translateZ(${radius}px)`;
});

// Flip on click
cards.forEach(card => {
  const inner = card.querySelector('.card-inner');
  card.addEventListener('click', () => {
    inner.classList.toggle('flipped');
  });
});







