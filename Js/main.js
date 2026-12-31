const translations = {
    es: {
        navAbout: "Sobre mí",
        navSkills: "Tecnologías",
        navProjects: "Proyectos",
        navContact: "Contacto",
        resume: "CV",
        heroRole: "Desarrollador Full Stack",
        heroDescription: "Creo soluciones web modernas, fluidas y con impacto. Disfruto trabajar en equipo y enfrentar nuevos desafíos.",
        viewProjects: "Ver proyectos",
        githubProfile: "Visitar el perfil de Nicolas Reynoso en GitHub",
        linkedinProfile: "Visitar el perfil de Nicolas Reynoso en LinkedIn",
        aboutHeading: "Sobre mí",
        aboutDescription: "¡Hola! Soy desarrollador web junior de Argentina y estoy buscando mi primera experiencia profesional en desarrollo de software. Mi camino en tecnología está impulsado por el deseo de aprender, innovar y contribuir a proyectos que generen un impacto. Disfruto trabajar en equipo y siempre me entusiasma enfrentar nuevos desafíos.",
        educationHeading: "Formación académica",
        socialScienceDegree: "Bachiller en Ciencias Sociales",
        webDevelopmentDegree: "Título en desarrollo web",
        technologiesHeading: "Tecnologías que utilizo",
        languagesHeading: "Lenguajes",
        frameworksHeading: "Frameworks y bibliotecas",
        toolsHeading: "Herramientas y plataformas",
        projectsHeading: "Proyectos que he desarrollado",
        featuredProject: "Proyecto destacado",
        techStoreDescription: "Plataforma de comercio electrónico de tecnología donde los usuarios pueden explorar y comprar productos electrónicos. Desarrollada con Angular y Node.js, y SQL Server como base de datos.",
        ruteayaDescription: "Plataforma colaborativa de transporte que conecta a conductores con oportunidades de entrega a lo largo de sus rutas habituales, permitiéndoles obtener ingresos adicionales. Desarrollada con C# y .NET, utilizando SQL Server.",
        ventanetDescription: "Desarrollado en equipo de cinco personas con Spring MVC, Docker y API REST. El proyecto fortaleció mi experiencia con la arquitectura MVC, las pruebas automatizadas y los flujos de trabajo colaborativos con Git.",
        challengeHubDescription: "Plataforma de cuestionarios full stack desarrollada con PHP y MySQL, con autenticación de usuarios, gestión de roles, moderación de preguntas, paneles de estadísticas y sistema de dificultad adaptativa.",
        techStoreRepository: "Ver el repositorio de TechStore en GitHub",
        ruteayaRepository: "Ver el repositorio de RuteaYa en GitHub",
        ventanetRepository: "Ver el repositorio de Ventanet en GitHub",
        challengeHubRepository: "Ver el repositorio de Challenge Hub en GitHub",
        contactEyebrow: "¿Qué sigue?",
        contactHeading: "Hablemos",
        contactDescription: "Actualmente estoy buscando nuevas oportunidades y mi bandeja de entrada está abierta. Si tienes una pregunta o simplemente quieres saludar, haré lo posible por responderte.",
        mailMe: "Escribime",
        contactAlternative: "¿No funciona el botón? También podés escribirme por correo o llamarme:",
        emailLabel: "Correo electrónico",
        phoneLabel: "Teléfono",
        directContact: "Datos de contacto directo",
        footerCredit: "Diseñado y desarrollado por Nicolas Reynoso",
        footerCopyright: "© 2026 Nicolas Reynoso. Todos los derechos reservados.",
        primaryNavigation: "Navegación principal",
        menuOpen: "Abrir menú de navegación",
        menuClose: "Cerrar menú de navegación",
        languageSelector: "Seleccionar idioma",
        changeToSpanish: "ES, cambiar a español",
        changeToEnglish: "EN, cambiar a inglés",
        pastEducationDate: "2005 - 2020",
        currentEducationDate: "2024 - Actualidad",
        aiAgents: "Agentes de IA",
        mailSubject: "Consulta desde tu portfolio"
    },
    en: {
        navAbout: "About",
        navSkills: "Skills",
        navProjects: "Projects",
        navContact: "Contact",
        resume: "Resume",
        heroRole: "Full Stack Developer",
        heroDescription: "I create seamless and impactful web solutions with modern technologies. I thrive in collaborative environments and enjoy tackling new challenges.",
        viewProjects: "View projects",
        githubProfile: "Visit Nicolas Reynoso on GitHub",
        linkedinProfile: "Visit Nicolas Reynoso on LinkedIn",
        aboutHeading: "About Me",
        aboutDescription: "Hello! I am a junior web developer from Argentina who is looking for his first experience in real world software development. My journey into tech is fueled by a desire to learn, innovate, and contribute to projects that make a difference. I thrive in collaborative environments and am always excited to tackle new challenges.",
        educationHeading: "Education History",
        socialScienceDegree: "Bachelor of Social Science degree",
        webDevelopmentDegree: "Degree in web development",
        technologiesHeading: "Technologies I Work With",
        languagesHeading: "Languages",
        frameworksHeading: "Frameworks & Libraries",
        toolsHeading: "Tools & Platforms",
        projectsHeading: "Some Things I've Built",
        featuredProject: "Featured Project",
        techStoreDescription: "A technology e-commerce platform where users can browse and purchase electronic products. Developed with Angular and Node.js, using SQL Server as its database.",
        ruteayaDescription: "A collaborative transportation platform that connects drivers with delivery opportunities along their existing routes, allowing them to earn extra income. Built with C# and .NET, using SQL Server.",
        ventanetDescription: "Developed as a team of five using Spring MVC, Docker and REST APIs. The project strengthened my experience with MVC architecture, automated testing and collaborative Git workflows.",
        challengeHubDescription: "A full-stack quiz platform built with PHP and MySQL featuring user authentication, role management, question moderation, statistics dashboards and an adaptive difficulty system.",
        techStoreRepository: "View the TechStore repository on GitHub",
        ruteayaRepository: "View the RuteaYa repository on GitHub",
        ventanetRepository: "View the Ventanet repository on GitHub",
        challengeHubRepository: "View the Challenge Hub repository on GitHub",
        contactEyebrow: "What's Next?",
        contactHeading: "Get In Touch",
        contactDescription: "I am currently looking for new opportunities and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!",
        mailMe: "Mail Me",
        contactAlternative: "If the button doesn't work, you can email me or call me:",
        emailLabel: "Email",
        phoneLabel: "Phone",
        directContact: "Direct contact details",
        footerCredit: "Designed & Built by Nicolas Reynoso",
        footerCopyright: "© 2026 Nicolas Reynoso. All rights reserved.",
        primaryNavigation: "Primary navigation",
        menuOpen: "Open navigation menu",
        menuClose: "Close navigation menu",
        languageSelector: "Select language",
        changeToSpanish: "ES, switch to Spanish",
        changeToEnglish: "EN, switch to English",
        pastEducationDate: "2005 - 2020",
        currentEducationDate: "2024 - Present",
        aiAgents: "AI Agents",
        mailSubject: "Contact from your portfolio"
    }
};

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

let currentLanguage = "es";

try {
    const savedLanguage = window.localStorage.getItem("portfolio-language");
    if (savedLanguage === "es" || savedLanguage === "en") {
        currentLanguage = savedLanguage;
    }
} catch (error) {
    console.warn("Could not read the saved language preference.", error);
}

const setLanguage = (language, savePreference = true) => {
    const dictionary = translations[language];
    if (!dictionary) {
        console.error(`Unsupported portfolio language: ${language}`);
        return;
    }

    currentLanguage = language;
    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const translation = dictionary[element.dataset.i18n];
        if (typeof translation !== "string") {
            console.error(`Missing ${language} translation: ${element.dataset.i18n}`);
            return;
        }
        element.textContent = translation;
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        const translation = dictionary[element.dataset.i18nAriaLabel];
        if (typeof translation !== "string") {
            console.error(`Missing ${language} accessible label: ${element.dataset.i18nAriaLabel}`);
            return;
        }
        element.setAttribute("aria-label", translation);
    });

    const menuIsExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-label", dictionary[menuIsExpanded ? "menuClose" : "menuOpen"]);

    document.querySelectorAll(".language-switch button").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });

    const emailLink = document.querySelector(".contact-action");
    const emailAddress = emailLink.href.split("?")[0];
    emailLink.href = `${emailAddress}?subject=${encodeURIComponent(dictionary.mailSubject)}`;

    if (savePreference) {
        try {
            window.localStorage.setItem("portfolio-language", language);
        } catch (error) {
            console.warn("Could not save the language preference.", error);
        }
    }

    updateScrollProgress();
    updateActiveNavigation();
};

document.querySelectorAll(".language-switch button").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
});

const setNavigationOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", translations[currentLanguage][isOpen ? "menuClose" : "menuOpen"]);
    navigation.classList.toggle("is-open", isOpen);
};

menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    setNavigationOpen(!isExpanded);
});

navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        setNavigationOpen(false);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("is-open")) {
        setNavigationOpen(false);
        menuToggle.focus();
    }
});

const sectionLinks = [...document.querySelectorAll('.nav_links a[href^="#"]')];
const navigationSections = sectionLinks
    .map((link) => document.querySelector(link.hash))
    .filter(Boolean);

const updateActiveNavigation = () => {
    const activeSection = navigationSections
        .filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.4)
        .sort((first, second) => second.getBoundingClientRect().top - first.getBoundingClientRect().top)[0];

    sectionLinks.forEach((link) => {
        if (activeSection && link.hash === `#${activeSection.id}`) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
};

let navigationObserver = null;
if ("IntersectionObserver" in window) {
    try {
        navigationObserver = new IntersectionObserver(updateActiveNavigation, {
            rootMargin: "-40% 0px -45% 0px",
            threshold: 0
        });
    } catch (error) {
        console.warn("Active navigation observer is unavailable; using scroll updates.", error);
    }
}

document.body.classList.add("motion-ready");

const revealItems = [...document.querySelectorAll(".scroll-reveal")];
let revealObserver = null;
let initialRevealTimeout = null;

const showAllRevealItems = () => {
    if (initialRevealTimeout !== null) {
        window.clearTimeout(initialRevealTimeout);
        initialRevealTimeout = null;
    }
    if (revealObserver) {
        revealObserver.disconnect();
        revealObserver = null;
    }
    revealItems.forEach((item) => {
        item.classList.remove("is-pending");
        item.classList.add("is-visible");
    });
};

let reduceMotion = true;
try {
    reduceMotion = typeof window.matchMedia !== "function"
        || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
} catch (error) {
    console.warn("Could not read the motion preference; keeping reveal content visible.", error);
}

if (revealItems.length && !reduceMotion && "IntersectionObserver" in window) {
    const awaitingInitialEntries = new Set(revealItems);
    try {
        revealObserver = new IntersectionObserver((entries, observer) => {
            try {
                entries.forEach((entry) => {
                    awaitingInitialEntries.delete(entry.target);
                    if (entry.isIntersecting) {
                        entry.target.classList.remove("is-pending");
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    } else {
                        entry.target.classList.add("is-pending");
                    }
                });

                if (!awaitingInitialEntries.size && initialRevealTimeout !== null) {
                    window.clearTimeout(initialRevealTimeout);
                    initialRevealTimeout = null;
                }
            } catch (error) {
                console.warn("Scroll reveal failed; showing all content.", error);
                showAllRevealItems();
            }
        }, { threshold: 0.12 });

        revealItems.forEach((item) => revealObserver.observe(item));
        initialRevealTimeout = window.setTimeout(() => {
            if (awaitingInitialEntries.size) {
                console.warn("Scroll reveal did not initialize; showing all content.");
                showAllRevealItems();
            }
        }, 1500);
    } catch (error) {
        console.warn("Scroll reveal observer is unavailable; showing all content.", error);
        showAllRevealItems();
    }
}

if (navigationObserver) {
    try {
        navigationSections.forEach((section) => navigationObserver.observe(section));
    } catch (error) {
        console.warn("Active navigation observer failed; using scroll updates.", error);
        navigationObserver.disconnect();
        navigationObserver = null;
    }
}

const progressFill = document.querySelector(".scroll-progress-fill");

const updateScrollProgress = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
    progressFill.style.transform = `scaleX(${progress})`;
};

const updateScrollIndicators = () => {
    updateScrollProgress();
    updateActiveNavigation();
};

window.addEventListener("scroll", updateScrollIndicators, { passive: true });
window.addEventListener("resize", updateScrollIndicators, { passive: true });
window.addEventListener("hashchange", updateScrollIndicators);
setLanguage(currentLanguage, false);
updateScrollIndicators();
