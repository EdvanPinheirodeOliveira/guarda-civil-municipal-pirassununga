// =========================================================
// GUARDA CIVIL MUNICIPAL - SISTEMA FRONT-END
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // ELEMENTOS PRINCIPAIS
    // =====================================================

    const header = document.querySelector("header");

    const menuButton = document.getElementById("menu-mobile");

    const navMenu = document.querySelector("nav");

    const menuIcon = menuButton?.querySelector("i");

    const navLinks = document.querySelectorAll("nav a");

    const btnSaiba = document.getElementById("btnSaiba");

    const secaoInstitucional = document.getElementById("institucional");

    const animatedCards = document.querySelectorAll(
        ".status-card, .institucional-card, .news-card, .contato-card"
    );

    // =====================================================
    // MENU MOBILE
    // =====================================================

    if (menuButton && navMenu) {

        menuButton.addEventListener("click", () => {

            navMenu.classList.toggle("menu-open");

            // ALTERA ÍCONE

            if (menuIcon) {

                menuIcon.classList.toggle("fa-bars");

                menuIcon.classList.toggle("fa-xmark");
            }
        });

        // FECHA MENU AO CLICAR NOS LINKS

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                if (window.innerWidth <= 900) {

                    navMenu.classList.remove("menu-open");

                    if (menuIcon) {

                        menuIcon.classList.remove("fa-xmark");

                        menuIcon.classList.add("fa-bars");
                    }
                }
            });
        });

        // RESETA MENU AO VOLTAR DESKTOP

        window.addEventListener("resize", () => {

            if (window.innerWidth > 900) {

                navMenu.classList.remove("menu-open");

                if (menuIcon) {

                    menuIcon.classList.remove("fa-xmark");

                    menuIcon.classList.add("fa-bars");
                }
            }
        });
    }

    // =====================================================
    // BOTÃO SUBCOMANDANTE
    // =====================================================

    if (btnSaiba && secaoInstitucional) {

        btnSaiba.addEventListener("click", (event) => {

            const href = btnSaiba.getAttribute("href");

            // SE FOR LINK INTERNO
            if (href === "#institucional") {

                event.preventDefault();

                secaoInstitucional.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    }

    // =====================================================
    // SCROLL SUAVE LINKS MENU
    // =====================================================

    navLinks.forEach(link => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            // APENAS LINKS INTERNOS

            if (targetId.startsWith("#")) {

                const targetSection = document.querySelector(targetId);

                if (targetSection) {

                    event.preventDefault();

                    targetSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }
        });
    });

    // =====================================================
    // HEADER DINÂMICO
    // =====================================================

    window.addEventListener("scroll", () => {

        if (window.scrollY > 40) {

            header.classList.add("header-scroll");

        } else {

            header.classList.remove("header-scroll");
        }
    });

    // =====================================================
    // ANIMAÇÃO REVEAL DOS CARDS
    // =====================================================

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show-card");

                revealObserver.unobserve(entry.target);
            }
        });

    }, {
        threshold: 0.15
    });

    animatedCards.forEach(card => {

        card.classList.add("hidden-card");

        revealObserver.observe(card);
    });

    // =====================================================
    // SWIPER - CARROSSEL DE OCORRÊNCIAS
    // =====================================================

    const noticiasSwiper = new Swiper(".noticiasSwiper", {

        loop: true,

        spaceBetween: 30,

        grabCursor: true,

        centeredSlides: false,

        autoplay: {

            delay: 4500,

            disableOnInteraction: false
        },

        pagination: {

            el: ".swiper-pagination",

            clickable: true
        },

        navigation: {

            nextEl: ".swiper-button-next",

            prevEl: ".swiper-button-prev"
        },

        breakpoints: {

            0: {

                slidesPerView: 1
            },

            768: {

                slidesPerView: 2
            },

            1200: {

                slidesPerView: 3
            }
        }
    });

});


// ==========================================
// MENU MOBILE
// ==========================================

const menuMobile = document.getElementById("menu-mobile");
const nav = document.querySelector("nav");

menuMobile.addEventListener("click", () => {

    nav.classList.toggle("active");

});

// ==========================================
// SWIPER OCORRÊNCIAS
// ==========================================

const noticiasSwiper = new Swiper(".noticiasSwiper", {

    loop: true,

    spaceBetween: 30,

    autoplay: {

        delay: 4000,
        disableOnInteraction: false,

    },

    pagination: {

        el: ".ocorrencias .swiper-pagination",
        clickable: true,

    },

    navigation: {

        nextEl: ".ocorrencias .swiper-button-next",
        prevEl: ".ocorrencias .swiper-button-prev",

    },

    breakpoints: {

        0: {

            slidesPerView: 1,

        },

        768: {

            slidesPerView: 2,

        },

        1100: {

            slidesPerView: 3,

        }

    }

});

// ==========================================
// SWIPER COMUNICADOS
// ==========================================

const comunicadosSwiper = new Swiper(".comunicadosSwiper", {

    loop: true,

    spaceBetween: 30,

    autoplay: {

        delay: 5000,
        disableOnInteraction: false,

    },

    pagination: {

        el: ".comunicados .swiper-pagination",
        clickable: true,

    },

    navigation: {

        nextEl: ".comunicados .swiper-button-next",
        prevEl: ".comunicados .swiper-button-prev",

    },

    breakpoints: {

        0: {

            slidesPerView: 1,

        },

        768: {

            slidesPerView: 2,

        },

        1100: {

            slidesPerView: 3,

        }

    }

});