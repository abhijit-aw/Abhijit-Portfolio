/* ==========================================================
   Abhijit Awatare — Portfolio
   All behavior lives here. Beginner-friendly, well commented.
   ========================================================== */

// ==========================================
// ALL WEBSITE LINKS - EDIT ONLY THIS SECTION
// ==========================================

const links = {

    // Personal Links

    linkedin:
        "https://www.linkedin.com/in/abhijit-awatare-a096a0311/",

    github:
        "https://github.com/dashboard",

    // instagram:
    //     "PASTE_YOUR_INSTAGRAM_LINK_HERE",

    email:
          "mailto:abhijitawatare2@gmail.com",


    // Resume

    resume:
        "Abhi web resume.pdf",


    // ======================================
    // PROJECT LINKS
    // ======================================

    ventro: {
        liveDemo:
            "https://abhijit-aw.github.io/VENTRO-E-commerce-/",

        github:
            "https://github.com/dashboard"
    },

  BiteBrewcafewebsite: {
        liveDemo:
            "https://abhijit-aw.github.io/Bite-Brew-cafe-website/",

        github:
            "https://github.com/dashboard"
    },

    digitalClock: {
        liveDemo:
            "https://abhijit-aw.github.io/Digital-clock/",

        github:
            "https://github.com/dashboard"
    },

  portfolio: {
        liveDemo:
            "https://abhijit-aw.github.io/Abhijit-Portfolio/",

        github:
            "https://github.com/dashboard"
    },
  
    
    abhiShop: {
        liveDemo:
            " https://abhijit-aw.github.io/abhi-shop/",

        github:
            "https://github.com/dashboard"
    },


    ticTacToe: {
        liveDemo:
            "https://abhijit-aw.github.io/Tic-toc-tac-game/",

        github:
            "https://github.com/dashboard"
    },

//       imageSlider: {
//         liveDemo:
//             "PASTE_IMAGE_SLIDER_LIVE_DEMO_LINK_HERE",

//         github:
//             "https://github.com/dashboard"
//     },

 };

// ==========================================
// CONTACT FORM - EDIT YOUR FORMSPREE URL HERE
// ==========================================

const formspreeURL =
    "https://formspree.io/f/xgawnavq";


// ------------------------------------------
// Helper: read "ventro.liveDemo" style keys
// ------------------------------------------
function getLink(path) {
    return path.split(".").reduce(function (obj, key) {
        return obj ? obj[key] : undefined;
    }, links);
}

function isPlaceholder(url) {
    return !url || url.indexOf("PASTE_") !== -1;
}


// ==========================================
// APPLY LINKS FROM THE CENTRAL CONFIG
// ==========================================
// Every element with data-link="..." gets its href
// from the links object above. Placeholder links
// show a small notice instead of opening.

const linkNotice = document.getElementById("linkNotice");
let noticeTimer = null;

function showLinkNotice() {
    linkNotice.classList.add("show");
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(function () {
        linkNotice.classList.remove("show");
    }, 3200);
}

document.querySelectorAll("[data-link]").forEach(function (el) {
    const url = getLink(el.getAttribute("data-link"));
    if (url) {
        el.setAttribute("href", url);
    }
    el.addEventListener("click", function (event) {
        if (isPlaceholder(url)) {
            event.preventDefault();
            showLinkNotice();
        }
    });
});


// ==========================================
// MOBILE MENU
// ==========================================

const hamburgerBtn = document.getElementById("hamburgerBtn");
const mobileMenu = document.getElementById("mobileMenu");

function closeMobileMenu() {
    mobileMenu.classList.remove("open");
    hamburgerBtn.classList.remove("open");
    document.body.style.overflow = "";
}

hamburgerBtn.addEventListener("click", function () {
    const isOpen = mobileMenu.classList.toggle("open");
    hamburgerBtn.classList.toggle("open", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
});

// Clicking a mobile nav item closes the menu
mobileMenu.querySelectorAll(".mobile-nav-link").forEach(function (link) {
    link.addEventListener("click", closeMobileMenu);
});

// Clicking outside the menu content closes it
mobileMenu.addEventListener("click", function (event) {
    if (event.target === mobileMenu) {
        closeMobileMenu();
    }
});


// ==========================================
// NAVIGATION (smooth scrolling)
// ==========================================
// scroll-behavior: smooth in CSS does the work;
// this just makes sure anchor clicks never jump.

document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
        const targetId = anchor.getAttribute("href");
        if (targetId.length > 1) {
            const target = document.querySelector(targetId);
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        }
    });
});


// ==========================================
// ACTIVE SECTION (IntersectionObserver)
// ==========================================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link-item");

const sectionObserver = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");
                navLinks.forEach(function (link) {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("data-section") === id
                    );
                });
            }
        });
    },
    { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach(function (section) {
    sectionObserver.observe(section);
});


// ==========================================
// DARK MODE (with localStorage persistence)
// ==========================================

const themeToggles = document.querySelectorAll(".theme-toggle");

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggles.forEach(function (btn) {
        btn.querySelector("span").textContent =
            theme === "dark" ? "Light Mode" : "Dark Mode";
    });
}

// Load saved theme on startup (default: light)
applyTheme(localStorage.getItem("theme") || "light");

themeToggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const current =
            document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        localStorage.setItem("theme", next);
        applyTheme(next);
    });
});


// ==========================================
// PROJECTS - VIEW ALL
// ==========================================

const viewAllBtn = document.getElementById("viewAllProjectsBtn");
const extraProjects = document.querySelectorAll(".project-extra");
let projectsExpanded = false;

viewAllBtn.addEventListener("click", function () {
    projectsExpanded = !projectsExpanded;
    extraProjects.forEach(function (col) {
        col.classList.toggle("d-none", !projectsExpanded);
    });
    viewAllBtn.innerHTML = projectsExpanded
        ? 'Show Less <i class="bi bi-arrow-up"></i>'
        : 'View All Projects <i class="bi bi-arrow-right"></i>';
});


// ==========================================
// AI ASSISTANT
// ==========================================

const aiFab = document.getElementById("aiFab");
const aiPanel = document.getElementById("aiPanel");
const aiClose = document.getElementById("aiClose");
const aiMessages = document.getElementById("aiMessages");
const aiForm = document.getElementById("aiForm");
const aiInput = document.getElementById("aiInput");
const aiQuick = document.getElementById("aiQuick");

aiFab.addEventListener("click", function () {
    aiPanel.classList.toggle("open");
});
aiClose.addEventListener("click", function () {
    aiPanel.classList.remove("open");
});

function addMessage(text, sender) {
    const bubble = document.createElement("div");
    bubble.className = "ai-msg " + sender;
    bubble.textContent = text;
    aiMessages.appendChild(bubble);
    aiMessages.scrollTop = aiMessages.scrollHeight;
}

// ----- Knowledge base (edit answers freely) -----
function linkOrSoon(url, label) {
    return isPlaceholder(url)
        ? label + " will be shared here soon."
        : label + ": " + url;
}

const quickAnswers = {
    about:
        "Abhijit Awatare is an MCA student and Web Developer. He builds modern, responsive and user-friendly websites using HTML, CSS, JavaScript and Bootstrap.",
    skills:
        "Abhijit's skills:\n• Frontend: HTML5, CSS3, JavaScript, Bootstrap\n• Programming: JavaScript, Java\n• Database: SQL, MySQL\n• Tools: Git, GitHub, VS Code",
    projects:
        "Abhijit has built 7 projects:\n1. VENTRO — E-commerce Website\n2.Bite & Brew— Cafe Website \n3. Digital Clock — JavaScript Web App\n4. Personal Portfolio —  Website\n5.Abhi Shop — E-commerce Website \n6. Tic Tac Toe — Game\n7.  Image Slider — JavaScript Project",
    education:
        "Abhijit is pursuing his MCA (2025 – Present, Final Year) and completed his BCA (2023 – 2025).",
    experience:
        "Abhijit worked as a Web Development Intern at Seven Mentor Private Limited, where he built responsive web pages and frontend interfaces with HTML, CSS and JavaScript.",
    contact:
        "You can reach Abhijit through the contact form at the bottom of this page, or via the Email, LinkedIn and GitHub links in the Contact section."
};

function getBotReply(question) {
    const q = question.toLowerCase();

    if (q.includes("who is abhijit") || q.includes("who are you") || q === "who") {
        return quickAnswers.about;
    }
    if (q.includes("what does abhijit do") || q.includes("what do you do") || q.includes("role")) {
        return "Abhijit is a Web Developer and MCA student. He turns ideas into clean, interactive and practical web experiences.";
    }
    if (q.includes("skill")) {
        return quickAnswers.skills;
    }
    if (q.includes("project") || q.includes("work") || q.includes("built") || q.includes("created")) {
        return quickAnswers.projects;
    }
    if (q.includes("bca")) {
        return "Abhijit completed his BCA (Bachelor of Computer Applications) from 2023 to 2025.";
    }
    if (q.includes("mca") || q.includes("master")) {
        return "Abhijit started his MCA (Master of Computer Applications) in 2025 and is currently in his final year.";
    }
    if (q.includes("education") || q.includes("study") || q.includes("college") || q.includes("degree")) {
        return quickAnswers.education;
    }
    if (q.includes("experience") || q.includes("intern")) {
        return quickAnswers.experience;
    }
    if (q.includes("github")) {
        return linkOrSoon(links.github, "Abhijit's GitHub");
    }
    if (q.includes("linkedin")) {
        return linkOrSoon(links.linkedin, "Abhijit's LinkedIn");
    }
    if (q.includes("contact") || q.includes("email") || q.includes("reach") || q.includes("hire")) {
        return quickAnswers.contact;
    }
    if (q.includes("resume") || q.includes("cv")) {
        return "You can download Abhijit's resume using the 'Download Resume' button in the hero section at the top.";
    }
    if (q.includes("hello") || q.includes("hi") || q.includes("hey") || q.includes("namaste")) {
        return "Hello! Ask me about Abhijit's skills, projects, education, experience or how to contact him.";
    }
    return "I'm not sure about that. Try asking about Abhijit's skills, projects, education, experience or contact details.";
}

function askBot(question) {
    addMessage(question, "user");
    // Small delay so the reply feels natural
    setTimeout(function () {
        addMessage(getBotReply(question), "bot");
    }, 450);
}

aiForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const question = aiInput.value.trim();
    if (!question) return;
    aiInput.value = "";
    askBot(question);
});

// Quick buttons
const quickLabels = {
    about: "Who is Abhijit?",
    skills: "What skills does Abhijit have?",
    projects: "What projects has Abhijit created?",
    education: "What is Abhijit's education?",
    experience: "What is Abhijit's experience?",
    contact: "How can I contact Abhijit?"
};

aiQuick.querySelectorAll("button").forEach(function (btn) {
    btn.addEventListener("click", function () {
        const key = btn.getAttribute("data-q");
        addMessage(quickLabels[key], "user");
        setTimeout(function () {
            addMessage(quickAnswers[key], "bot");
        }, 450);
    });
});

// Initial greeting
addMessage("Hi! I'm Abhijit AI Assistant.\nHow can I help you today?", "bot");


// ==========================================
// CONTACT FORM (Formspree)
// ==========================================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const sendBtn = document.getElementById("sendMessageBtn");

function setFieldState(input, isValid) {
    input.classList.toggle("invalid", !isValid);
    const error = input.parentElement.querySelector(".field-error");
    if (error) {
        error.classList.toggle("show", !isValid);
    }
    return isValid;
}

function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("formName");
    const email = document.getElementById("formEmail");
    const subject = document.getElementById("formSubject");
    const message = document.getElementById("formMessage");

    // Validate all fields
    const checks = [
        setFieldState(name, name.value.trim() !== ""),
        setFieldState(email, validateEmail(email.value.trim())),
        setFieldState(subject, subject.value.trim() !== ""),
        setFieldState(message, message.value.trim() !== "")
    ];

    if (checks.indexOf(false) !== -1) {
        formStatus.textContent = "";
        return;
    }

    if (isPlaceholder(formspreeURL)) {
        formStatus.textContent =
            // "Almost there — paste your Formspree URL at the top of script.js to enable sending.";
            
        formStatus.className = "form-status error";
        return;
    }

    // Send to Formspree
    sendBtn.disabled = true;
    formStatus.textContent = "Sending...";
    formStatus.className = "form-status";

    fetch(formspreeURL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(contactForm)
    })
        .then(function (response) {
            if (response.ok) {
                formStatus.textContent = "Message sent successfully!";
                formStatus.className = "form-status success";
                contactForm.reset();
            } else {
                throw new Error("Formspree error");
            }
        })
        .catch(function () {
            formStatus.textContent = "Something went wrong. Please try again.";
            formStatus.className = "form-status error";
        })
        .finally(function () {
            sendBtn.disabled = false;
        });
});

// Clear error styling while typing
contactForm.querySelectorAll("input, textarea").forEach(function (field) {
    field.addEventListener("input", function () {
        field.classList.remove("invalid");
        const error = field.parentElement.querySelector(".field-error");
        if (error) error.classList.remove("show");
    });
});


// ==========================================
// BACK TO TOP
// ==========================================

const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    backToTopBtn.classList.toggle("show", window.scrollY > 400);
});

backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


// ==========================================
// ANIMATIONS (scroll reveal + hero parallax)
// ==========================================

// Fade / slide-up reveal when elements enter the viewport
const revealObserver = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(function (el) {
    revealObserver.observe(el);
});

// Subtle parallax on the hero photo (desktop only)
const heroPhoto = document.getElementById("heroPhoto");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

window.addEventListener("scroll", function () {
    if (reduceMotion.matches || window.innerWidth < 992 || !heroPhoto) return;
    const offset = Math.min(window.scrollY * 0.06, 40);
    heroPhoto.style.transform = "translateY(" + offset + "px)";
});
