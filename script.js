document.addEventListener("DOMContentLoaded", function () {
    // --- NAV MENU LOGIC ---
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const icon = menuToggle.querySelector("i");

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
        } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-times");
        });
    });

    // --- TYPING EFFECT LOGIC ---
    const typedTextSpan = document.getElementById("typed-text");
    const cursorSpan = document.querySelector(".typed-text-cursor");

    const roles = ["Front-End Developer", "Web Developer", "Designer"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let roleIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < roles[roleIndex].length) {
            typedTextSpan.textContent += roles[roleIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(type, typingDelay + 500);
        }
    }

    if (roles.length) setTimeout(type, 1000);


    // --- PORTFOLIO FILTERING AND MODAL LOGIC ---

    const tabButtons = document.querySelectorAll(".tab-btn");
    const projectItems = document.querySelectorAll(".project-item");
    
    const modal = document.getElementById("projectModal");
    const closeBtn = document.querySelector(".close-btn");
    const modalDetails = document.querySelector(".modal-details");

    // 1. PROJECT FILTERING (UPDATED FOR SMOOTH TRANSITION)
    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            const filter = button.getAttribute("data-filter");

            // Update active tab button
            tabButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            // Filter projects
            projectItems.forEach(item => {
                const isFiltered = (filter === "all" || item.classList.contains(filter));

                if (isFiltered) {
                    item.style.display = 'block'; // Ensure it's ready for visibility
                    setTimeout(() => {
                        item.classList.remove('hidden');
                    }, 10); // Short delay to re-enable transitions
                } else {
                    item.classList.add('hidden'); // Start fade/collapse
                    setTimeout(() => {
                        item.style.display = 'none'; // Then hide fully after transition
                    }, 300); 
                }
            });
        });
    });

    // 2. PROJECT DATA (MOCK DATA)
    const projectData = {
        web1: {
            title: "Modern E-commerce Platform",
            category: "Web Development",
            description: "A full-featured e-commerce site built with React and a RESTful API. Features include user authentication, shopping cart, and secure payment gateway integration. Focused on high performance and mobile responsiveness.",
            tools: ["React", "Node.js", "MongoDB", "SASS", "Stripe API"],
            image: "project-web-1-full.jpg",
            liveUrl: "#",
            repoUrl: "#"
        },
        design1: {
            title: "Innovative Startup Branding",
            category: "Graphic Design",
            description: "Complete brand identity package including logo design, color palette, typography guidelines, and style guide documentation. The goal was to create a clean, trustworthy, and modern look for a new FinTech startup.",
            tools: ["Figma", "Adobe Illustrator", "Procreate"],
            image: "project-design-1-full.jpg",
            liveUrl: "#",
            repoUrl: null
        },
        web2: {
            title: "Interactive Personal Portfolio",
            category: "Web Development",
            description: "This project showcases complex CSS animations, a dynamic typing effect (like the one here!), and responsive layout design without relying on heavy third-party libraries. Optimized for blazing-fast load times.",
            tools: ["HTML5", "CSS3 (Grid/Flex)", "Vanilla JavaScript"],
            image: "project-web-2-full.jpg",
            liveUrl: "#",
            repoUrl: "#"
        },
        design2: {
            title: "Viral Social Media Campaign",
            category: "Graphic Design",
            description: "Designed a series of 15 unique social media graphics (posts, stories, ads) to promote a client's product launch over a two-week period. Focused on high contrast visuals and clear messaging.",
            tools: ["Adobe Photoshop", "Canva Pro"],
            image: "project-design-2-full.jpg",
            liveUrl: "#", 
            repoUrl: null
        },
        web3: {
            title: "High-Converting SaaS Landing Page",
            category: "Web Development",
            description: "A one-page marketing site designed to capture leads. Built using Vue.js for form validation and lightweight interactivity. A/B testing was implemented to optimize conversion rates.",
            tools: ["Vue.js", "Tailwind CSS", "Netlify Forms"],
            image: "project-web-3-full.jpg",
            liveUrl: "#",
            repoUrl: "#"
        }
    };

    // 3. MODAL DISPLAY LOGIC
    projectItems.forEach(item => {
        item.addEventListener('click', () => {
            const projectId = item.getAttribute('data-project-id');
            const data = projectData[projectId];

            if (!data) return;

            // Build the dynamic HTML content for the modal
            let contentHTML = `
                <img src="${data.image}" alt="${data.title}">
                <h3>${data.title}</h3>
                <p class="category" style="color:#00ff9d; font-weight:600; margin-bottom:10px;">${data.category}</p>
                <p>${data.description}</p>
                
                <h4 style="color:#EAEAEA; margin-top: 25px;">Technologies Used:</h4>
                <p style="color:#fff;">${data.tools.map(tool => `<span style="display:inline-block; background:#0F1B3D; padding: 4px 10px; border-radius:4px; margin: 0 5px 5px 0; font-size:0.9rem;">${tool}</span>`).join('')}</p>
                
                <div class="project-links">
                    <a href="${data.liveUrl}" target="_blank">View Live</a>
                    ${data.repoUrl ? `<a href="${data.repoUrl}" target="_blank">Source Code</a>` : ''}
                </div>
            `;

            modalDetails.innerHTML = contentHTML;
            modal.style.display = "block";
        });
    });

    // Close Modal when 'x' is clicked
    closeBtn.addEventListener('click', () => {
        modal.style.display = "none";
    });

    // Close Modal when clicking outside of it
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

});