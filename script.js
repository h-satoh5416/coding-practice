/*------------ローディング画面------------*/

const loadingLogo = document.querySelector("#loading-logo");
const loading = document.querySelector("#loading");

window.addEventListener("load", () => {
    setTimeout(() => {
        loadingLogo.classList.add("fade-out");
    }, 1200);

    setTimeout(() => {
        loading.classList.add("fade-out")
        loading.addEventListener("animationend", (event) => {
            if (event.target !== loading) return;
            document.body.classList.add("appear");
        });
    }, 1500);
});

/*--------------プログレスバー--------------*/

const progressBar = document.querySelector("#scroll-progress");

window.addEventListener("load", () => {
   scrollProgress() 
});

window.addEventListener("scroll", () => {
   scrollProgress() 
});

function scrollProgress() {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY/scrollHeight) * 100;

    progressBar.style.width = progress + "%";
}


/*------------アコーディオン------------*/

const accordions = document.querySelectorAll(".accordion-area .title");

accordions.forEach(accordion => {
    accordion.addEventListener("click", () => {
        const isOpen = accordion.classList.contains("open");

        accordions.forEach(item => {
            item.classList.remove("open");
            item.closest("h3").nextElementSibling.classList.remove("open");
            item.setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
            accordion.classList.add("open");
            accordion.closest("h3").nextElementSibling.classList.add("open");
            accordion.setAttribute("aria-expanded", "true");
        }
    });
});

/*------------Menu------------*/

const menu = document.querySelector(".openbtn");
const navi = document.querySelector("#g-nav");

menu.addEventListener("click", () => {
    toggleMenu();
    if (menu.classList.contains("active")) {
        menu.setAttribute("aria-expanded", "true");
    } else {
        menu.setAttribute("aria-expanded", "false");
    }
});

navi.addEventListener("click", () => {
    closeMenu();
    menu.setAttribute("aria-expanded", "false");
});

function toggleMenu() {
    menu.classList.toggle("active");
    navi.classList.toggle("panelactive");
};

function closeMenu() {
    menu.classList.remove("active");
    navi.classList.remove("panelactive");
};

/*------------ページトップリンク------------*/
const pagetop = document.querySelector("#page-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        pagetop.classList.add("L-move");
        pagetop.classList.remove("R-move");
    } else {
        if (pagetop.classList.contains("L-move")) {
            pagetop.classList.remove("L-move");
            pagetop.classList.add("R-move");
        }
    }
});

/*--------------スクロール時の動き--------------*/
const bgextendTriggers = document.querySelectorAll(".bgextendTrigger");
const bgappearTriggers = document.querySelectorAll(".bgappearTrigger");
const flipTriggers = document.querySelectorAll(".flipTrigger");
const fadeUpTriggers = document.querySelectorAll(".fadeUpTrigger");

window.addEventListener("load", () => {
    const wrapper = document.querySelector(".wrapper");

    wrapper.addEventListener("animationstart", (event) => {
        if (event.target !== wrapper) return;
        scrollAnimation();
    });
});

window.addEventListener("scroll", () => {
    scrollAnimation();
});

function scrollAnimation() {
    toggleAnimationClass(bgextendTriggers, "bgextend");
    toggleAnimationClass(bgappearTriggers, "bgappear");
    toggleAnimationClass(flipTriggers, "flip");
    toggleAnimationClass(fadeUpTriggers, "fadeUp");
}

function  toggleAnimationClass(elements, className) {
    elements.forEach(element => {
        const elPosition = element.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const isInview = elPosition.top <= windowHeight + 50;

        if (isInview) {
            element.classList.add(className);
        } else {
            element.classList.remove(className);
        }
    });
}

/*--------------pc-nav の文字色の切り替え--------------*/

const naviLinks = document.querySelectorAll("#pc-nav a");
const sections = document.querySelectorAll("#vision, #service, #about, #faq, #contact");

window.addEventListener("load", () => {
    currentNav()
});

window.addEventListener("scroll", () => {
    currentNav()
});

function currentNav() {
    let currentSectionId = "";

    sections.forEach(section => {
        const sectionRect = section.getBoundingClientRect().top;
        if (sectionRect <= 200) {
            currentSectionId = section.id;
        }
    });

    naviLinks.forEach(link => {
        link.classList.toggle(
            "scroll-point",
            link.getAttribute("href") === "#" + currentSectionId
        );
    });
}
