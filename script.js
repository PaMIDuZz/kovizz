/* ============================================
   KoViZzz >The Hacker< Portfolio
   Vanilla JavaScript - Interactive Features
   ============================================ */

// ============================================
// EDITABLE DATA - Easy to customize
// ============================================

// Skill percentages (edit these values 0-100)
const skillsData = [
    {
        name: "Python",
        icon: "🐍",
        percent: 45,
        description: "Scripting, automation & security tooling"
    },
    {
        name: "JavaScript",
        icon: "⚡",
        percent: 40,
        description: "Interactive web experiences & logic"
    },
    {
        name: "C++",
        icon: "⚙️",
        percent: 30,
        description: "Systems programming fundamentals"
    },
    {
        name: "HTML5",
        icon: "📄",
        percent: 55,
        description: "Semantic structure & modern markup"
    },
    {
        name: "CSS3",
        icon: "🎨",
        percent: 50,
        description: "Responsive design & visual effects"
    }
];

// Project data (edit freely - no real repos claimed)
const projectsData = [
    {
        title: "Python Projects",
        description: "Collection of learning scripts focused on automation, basic networking tools, and Python fundamentals for cybersecurity.",
        tags: ["Python", "Scripting", "Learning"],
        github: "#"  // Replace with real repo URL when ready
    },
    {
        title: "Web Development",
        description: "Frontend experiments and portfolio sites built with pure HTML, CSS, and JavaScript. Focus on modern UI and cyber aesthetics.",
        tags: ["HTML5", "CSS3", "JavaScript"],
        github: "#"
    },
    {
        title: "JavaScript Projects",
        description: "Interactive web applications and mini-tools exploring DOM manipulation, animations, and client-side logic.",
        tags: ["JavaScript", "DOM", "UI"],
        github: "#"
    },
    {
        title: "Cybersecurity Learning Labs",
        description: "Hands-on practice environments and notes covering networking basics, Linux commands, and ethical hacking concepts.",
        tags: ["Security", "Linux", "Networking"],
        github: "#"
    }
];

// Terminal commands for animation
const terminalCommands = [
    { cmd: "whoami", output: "KoViZzz — Beginner Hacker" },
    { cmd: "cat status.txt", output: "Learning & Developing..." },
    { cmd: "ls skills/", output: "python/  javascript/  networking/" },
    { cmd: "echo $MOTTO", output: "Think Smart. Code Hard. Stay Anonymous." },
    { cmd: "uname -a", output: "SLHH Member | Sri Lanka" }
];

// ============================================
// LOADER
// ============================================
const loaderMessages = [
    "Initializing system...",
    "Loading modules...",
    "Establishing secure connection...",
    "Decrypting portfolio data...",
    "Access granted."
];

function runLoader() {
    const loader = document.getElementById("loader");
    const loaderText = document.getElementById("loaderText");
    const loaderProgress = document.getElementById("loaderProgress");
    let msgIndex = 0;
    let progress = 0;

    const interval = setInterval(() => {
        progress += Math.random() * 25 + 10;
        if (progress > 100) progress = 100;
        loaderProgress.style.width = progress + "%";

        if (msgIndex < loaderMessages.length) {
            loaderText.textContent = loaderMessages[msgIndex];
            msgIndex++;
        }

        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                loader.classList.add("hidden");
                document.body.style.overflow = "auto";
                initApp();
            }, 400);
        }
    }, 350);
}

// ============================================
// MATRIX RAIN
// ============================================
function initMatrix() {
    const canvas = document.getElementById("matrixCanvas");
    if (!canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
        canvas.style.display = "none";
        return;
    }

    const ctx = canvas.getContext("2d");
    let width, height, columns, drops;
    const fontSize = 14;
    const chars = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF<>{}[]|/*-+=$#@";

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        columns = Math.floor(width / fontSize);
        drops = Array(columns).fill(1);
    }

    function draw() {
        ctx.fillStyle = "rgba(5, 5, 5, 0.05)";
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = "#F5FF00";
        ctx.font = fontSize + "px monospace";

        for (let i = 0; i < drops.length; i++) {
            const char = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(char, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    resize();
    window.addEventListener("resize", resize);
    setInterval(draw, 50);
}

// ============================================
// CUSTOM CURSOR
// ============================================
function initCursor() {
    if (window.innerWidth <= 1024) return;

    const cursor = document.getElementById("customCursor");
    const follower = document.getElementById("cursorFollower");
    if (!cursor || !follower) return;

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + "px";
        cursor.style.top = mouseY + "px";
    });

    function animateFollower() {
        followerX += (mouseX - followerX) * 0.15;
        followerY += (mouseY - followerY) * 0.15;
        follower.style.left = followerX + "px";
        follower.style.top = followerY + "px";
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Hover effect on interactive elements
    const interactives = document.querySelectorAll("a, button, .btn, input, label, .skill-card, .project-card, .friend-card, .about-card");
    interactives.forEach((el) => {
        el.addEventListener("mouseenter", () => cursor.classList.add("hover"));
        el.addEventListener("mouseleave", () => cursor.classList.remove("hover"));
    });
}

// ============================================
// TYPING EFFECT
// ============================================
function typeWriter(element, text, speed = 100, callback) {
    let i = 0;
    element.textContent = "";
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }
    type();
}

function initTyping() {
    const usernameEl = document.getElementById("typingUsername");
    if (usernameEl) {
        typeWriter(usernameEl, "KoViZzz", 120);
    }
}

// ============================================
// TERMINAL ANIMATION
// ============================================
function initTerminal() {
    const body = document.getElementById("terminalBody");
    if (!body) return;

    let cmdIndex = 0;

    function runNext() {
        if (cmdIndex >= terminalCommands.length) {
            cmdIndex = 0;
            // Clear after a full cycle (keep last few lines visually clean)
            setTimeout(() => {
                body.innerHTML = "";
                runCommand();
            }, 2000);
            return;
        }
        runCommand();
    }

    function runCommand() {
        const item = terminalCommands[cmdIndex];
        const line = document.createElement("div");
        line.className = "terminal-line";
        line.innerHTML = `<span class="prompt">$</span> <span class="command"></span>`;
        body.appendChild(line);

        const cmdEl = line.querySelector(".command");
        typeWriter(cmdEl, item.cmd, 50, () => {
            setTimeout(() => {
                const out = document.createElement("div");
                out.className = "terminal-line";
                out.innerHTML = `<span class="output">${item.output}</span>`;
                body.appendChild(out);
                body.scrollTop = body.scrollHeight;
                cmdIndex++;
                setTimeout(runNext, 1500);
            }, 400);
        });
    }

    runNext();
}

// ============================================
// NAVIGATION
// ============================================
function initNav() {
    const navbar = document.getElementById("navbar");
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    // Scroll effect
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Mobile toggle
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Close on link click
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

    // Active section highlight
    const sections = document.querySelectorAll("section[id]");
    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY + 150;
        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    navLinks.forEach((l) => l.classList.remove("active"));
                    link.classList.add("active");
                }
            }
        });
    });
}

// ============================================
// SCROLL REVEAL
// ============================================
function initReveal() {
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
}

// ============================================
// SKILLS RENDER & ANIMATION
// ============================================
function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;

    grid.innerHTML = skillsData
        .map(
            (skill) => `
        <div class="skill-card glass reveal">
            <div class="skill-header">
                <div class="skill-icon">${skill.icon}</div>
                <span class="skill-name">${skill.name}</span>
            </div>
            <p class="skill-desc">${skill.description}</p>
            <div class="skill-bar-container">
                <div class="skill-bar-label">
                    <span>Proficiency</span>
                    <span>${skill.percent}%</span>
                </div>
                <div class="skill-bar">
                    <div class="skill-bar-fill" data-percent="${skill.percent}"></div>
                </div>
            </div>
        </div>
    `
        )
        .join("");
}

function animateSkillBars() {
    const bars = document.querySelectorAll(".skill-bar-fill");
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const percent = entry.target.getAttribute("data-percent");
                    entry.target.style.width = percent + "%";
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );
    bars.forEach((bar) => observer.observe(bar));
}

// ============================================
// PROJECTS RENDER
// ============================================
function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    grid.innerHTML = projectsData
        .map(
            (project) => `
        <div class="project-card glass reveal">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.description}</p>
            <div class="project-tags">
                ${project.tags.map((t) => `<span class="project-tag">${t}</span>`).join("")}
            </div>
            <a href="${project.github}" class="project-link" ${project.github === "#" ? 'onclick="return false;"' : 'target="_blank" rel="noopener noreferrer"'}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                <span>View on GitHub</span>
            </a>
        </div>
    `
        )
        .join("");
}

// ============================================
// IMAGE UPLOAD / REPLACEMENT
// ============================================
function initImageUploads() {
    // Main profile
    setupImageUpload("mainProfileUpload", ["mainProfileImg", "identityProfileImg", "friend2Img"]);
    // Friend 1 (DoWnZz)
    setupImageUpload("friend1Upload", ["friend1Img"]);
    // Friend 2 (KoViZzz self card)
    setupImageUpload("friend2Upload", ["friend2Img", "mainProfileImg", "identityProfileImg"]);
}

function setupImageUpload(inputId, targetImgIds) {
    const input = document.getElementById(inputId);
    if (!input) return;

    input.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file || !file.type.startsWith("image/")) return;

        const reader = new FileReader();
        reader.onload = (ev) => {
            targetImgIds.forEach((id) => {
                const img = document.getElementById(id);
                if (img) img.src = ev.target.result;
            });
            // Store in sessionStorage so it persists during the session
            try {
                sessionStorage.setItem("img_" + targetImgIds[0], ev.target.result);
            } catch (err) {
                // Storage full or unavailable — ignore
            }
        };
        reader.readAsDataURL(file);
    });
}

// Restore session images if available
function restoreSessionImages() {
    const mappings = [
        { key: "img_mainProfileImg", ids: ["mainProfileImg", "identityProfileImg", "friend2Img"] },
        { key: "img_friend1Img", ids: ["friend1Img"] }
    ];
    mappings.forEach(({ key, ids }) => {
        try {
            const data = sessionStorage.getItem(key);
            if (data) {
                ids.forEach((id) => {
                    const img = document.getElementById(id);
                    if (img) img.src = data;
                });
            }
        } catch (err) {
            // ignore
        }
    });
}

// ============================================
// COPY TO CLIPBOARD
// ============================================
function copyToClipboard(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
        const original = btn.textContent;
        btn.textContent = "Copied!";
        btn.style.color = "#00ff88";
        setTimeout(() => {
            btn.textContent = original;
            btn.style.color = "";
        }, 2000);
    }).catch(() => {
        // Fallback for older browsers
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        const original = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = original; }, 2000);
    });
}

// Make globally available for onclick
window.copyToClipboard = copyToClipboard;

// ============================================
// BACK TO TOP
// ============================================
function initBackToTop() {
    const btn = document.getElementById("backToTop");
    if (!btn) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            btn.classList.add("visible");
        } else {
            btn.classList.remove("visible");
        }
    });

    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ============================================
// LEVEL PROGRESS ANIMATION
// ============================================
function animateLevelProgress() {
    const bar = document.getElementById("levelBar");
    if (!bar) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    // Re-trigger width for animation
                    const width = bar.style.width;
                    bar.style.width = "0%";
                    requestAnimationFrame(() => {
                        bar.style.width = width;
                    });
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );
    observer.observe(bar);
}

// ============================================
// INIT APP
// ============================================
function initApp() {
    initMatrix();
    initCursor();
    initTyping();
    initTerminal();
    initNav();
    renderSkills();
    renderProjects();
    initReveal();
    animateSkillBars();
    animateLevelProgress();
    initImageUploads();
    restoreSessionImages();
    initBackToTop();
}

// Start
document.addEventListener("DOMContentLoaded", () => {
    document.body.style.overflow = "hidden";
    runLoader();
});
