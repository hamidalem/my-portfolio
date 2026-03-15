gsap.registerPlugin(ScrollTrigger);

// Helper to show elements before animation
const show = (el) => gsap.set(el, { autoAlpha: 1 });

// 1. PROGRESS BAR
gsap.to(".progress-bar", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { scrub: 0.3 }
});

// 2. HERO ANIMATION
const heroTL = gsap.timeline({ defaults: { ease: "power4.out" } });
show([".hero-title", ".hero-subtitle", ".hero-btn", ".hero-photo"]);

heroTL
  .from(".hero-photo", { scale: 0, opacity: 0, duration: 1.2, ease: "back.out(1.7)" })
  .from(".hero-title", { y: 100, skewY: 7, opacity: 0, duration: 1.5 }, "-=0.8")
  .from(".hero-subtitle", { y: 50, opacity: 0, duration: 1 }, "-=1")
  .from(".hero-btn", { scale: 0.5, opacity: 0, duration: 1, ease: "back.out(2)" }, "-=0.8");

// 3. NAVBAR BLUR ON SCROLL
ScrollTrigger.create({
    start: "top -50",
    onEnter: () => gsap.to("nav", { className: "fixed w-full z-50 transition-all duration-500 nav-active" }),
    onLeaveBack: () => gsap.to("nav", { className: "fixed w-full z-50 transition-all duration-500" }),
});

// 4. ABOUT SECTION
show([".about-text", ".about-img-container"]);
gsap.from(".about-img-container", {
    scrollTrigger: { trigger: ".about", start: "top 80%" },
    scale: 0.8, opacity: 0, duration: 1.5, ease: "expo.out"
});
gsap.from(".about-text", {
    scrollTrigger: { trigger: ".about", start: "top 80%" },
    x: 50, opacity: 0, duration: 1.2
});

// 5. SKILLS - POP UP & FLOAT
const skillCards = document.querySelectorAll(".skill-card");
show(skillCards);

// Entrance Pop-up
gsap.from(skillCards, {
    scrollTrigger: { trigger: ".skills", start: "top 80%" },
    scale: 0, opacity: 0, y: 100,
    stagger: 0.1, duration: 1, ease: "back.out(1.7)"
});

// Idle Floating Animation
skillCards.forEach((card, i) => {
    gsap.to(card, {
        y: "-=15",
        duration: 2 + (i * 0.2),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.1
    });
});

// 3D Tilt & Interactive Glow
skillCards.forEach((card) => {
    const glow = card.querySelector(".glow-effect");

    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 8;
        const rotateY = (centerX - x) / 8;

        gsap.killTweensOf(card, "y"); // Stop float on hover

        gsap.to(card, {
            rotateX, rotateY, scale: 1.1, z: 50, duration: 0.3
        });

        gsap.to(glow, {
            background: `radial-gradient(circle at ${x}px ${y}px, rgba(56, 189, 248, 0.3) 0%, transparent 80%)`,
            duration: 0.1
        });
    });

    card.addEventListener("mouseleave", () => {
        gsap.to(card, {
            rotateX: 0, rotateY: 0, scale: 1, z: 0, duration: 0.5, ease: "elastic.out(1, 0.3)"
        });
        // Resume float
        gsap.to(card, { y: "-=15", duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut" });
    });
});

// 6. PROJECTS ENTRANCE
show(".project-card");
gsap.from(".project-card", {
    scrollTrigger: { trigger: ".projects", start: "top 80%" },
    y: 100, opacity: 0, stagger: 0.2, duration: 1, ease: "power3.out"
});

// 7. CONTACT ENTRANCE
show(".contact form");
gsap.from(".contact form", {
    scrollTrigger: { trigger: ".contact", start: "top 80%" },
    y: 50, opacity: 0, duration: 1
});

const contactForm = document.querySelector('#contact form');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Stop page reload
    
    const button = contactForm.querySelector('button');
    const originalText = button.innerText;
    button.innerText = "Sending...";
    button.disabled = true;

    const formData = new FormData(contactForm);
    
    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            // GSAP Success Animation
            gsap.to(contactForm, {
                opacity: 0,
                y: -20,
                duration: 0.5,
                onComplete: () => {
                    contactForm.innerHTML = `<div class="text-center py-10">
                        <h3 class="text-3xl font-bold text-sky-400 mb-4">Message Sent!</h3>
                        <p class="text-slate-400">Thanks Hamid, I'll get back to you soon.</p>
                    </div>`;
                    gsap.from(contactForm, { opacity: 0, y: 20, duration: 0.5 });
                }
            });
        } else {
            alert("Oops! There was a problem sending your message.");
            button.innerText = originalText;
            button.disabled = false;
        }
    } catch (error) {
        alert("Error connecting to the server.");
        button.innerText = originalText;
        button.disabled = false;
    }
});

// Navbar glass effect on scroll
ScrollTrigger.create({
    start: "top -50",
    onEnter: () => gsap.to("nav", { className: "fixed w-full z-50 transition-all duration-500 nav-active" }),
    onLeaveBack: () => gsap.to("nav", { className: "fixed w-full z-50 transition-all duration-500" }),
});

// SKILL CARDS HOVER ANIMATION
skillCards.forEach((card) => {
    const glow = card.querySelector(".glow-effect");

    card.addEventListener("mouseenter", () => {
        gsap.to(card, {
            scale: 1.1,
            y: -10,
            duration: 0.4,
            ease: "power2.out"
        });
        gsap.to(glow, {
            opacity: 1,
            duration: 0.3
        });
    });

    card.addEventListener("mouseleave", () => {
        gsap.to(card, {
            scale: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out"
        });
        gsap.to(glow, {
            opacity: 0,
            duration: 0.3
        });
    });
});

const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach((card) => {
    const glow = card.querySelector(".glow-effect");
    const brandColor = card.getAttribute("data-color"); // Get the unique color

    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 8; 
        const rotateY = (centerX - x) / 8;

        gsap.killTweensOf(card, "y"); 

        gsap.to(card, {
            rotateX: rotateX,
            rotateY: rotateY,
            scale: 1.1,
            z: 50,
            duration: 0.3,
            ease: "power2.out"
        });

        // Use the Brand Color for the radial gradient glow
        gsap.to(glow, {
            background: `radial-gradient(circle at ${x}px ${y}px, ${brandColor}44 0%, transparent 80%)`,
            duration: 0.1
        });
    });

    card.addEventListener("mouseleave", () => {
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            z: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.3)"
        });

        // Resume float
        gsap.to(card, {
            y: "-=15",
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    });
});