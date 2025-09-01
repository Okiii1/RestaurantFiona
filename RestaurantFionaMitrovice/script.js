document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const links = navLinks.querySelectorAll("a");

  function updateHamburgerIcon() {
    if (navLinks.classList.contains("open")) {
      hamburger.textContent = "✕";
    } else {
      hamburger.textContent = "☰";
    }
  }

  hamburger.addEventListener("click", (e) => {
    e.stopPropagation(); // Parandalon klikimin të përhapet
    navLinks.classList.toggle("open");
    updateHamburgerIcon();
  });

  links.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      updateHamburgerIcon();
    });
  });

  // Mbyll menunë kur klikohet jashtë saj dhe jashtë butonit hamburger
  document.addEventListener("click", (event) => {
    const isClickInsideMenu = navLinks.contains(event.target);
    const isClickOnHamburger = hamburger.contains(event.target);

    if (!isClickInsideMenu && !isClickOnHamburger && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      updateHamburgerIcon();
    }
  });

  updateHamburgerIcon();
});

document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero");

  const imagesMobile = [
        "assets/ballina.jpg",
    //"assets/ballina3.jpg"
  ];

  const imagesDesktop = [
    "assets/ballina.jpg"
  ];

  const images = window.innerWidth < 768 ? imagesMobile : imagesDesktop;

  // Preload all images
  images.forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  let index = 0;

  function changeBackground() {
    hero.style.backgroundImage = `url('${images[index]}')`;
    hero.style.transition = "background-image 0.5s ease-in-out";
    index = (index + 1) % images.length;
  }

  changeBackground();
  setInterval(changeBackground, 3000);
});


// back to top 
document.addEventListener("DOMContentLoaded", () => {
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});


//menuu 
document.querySelectorAll(".tab").forEach(button => {
    button.addEventListener("click", () => {
      // Hiq active nga të tjerët
      document.querySelectorAll(".tab").forEach(btn => btn.classList.remove("active"));
      // Vendos active tek ky
      button.classList.add("active");

      // Fshih të gjitha tab-content
      document.querySelectorAll(".tab-content").forEach(content => content.style.display = "none");

      // Shfaq përmbajtjen përkatëse
      const tabId = button.getAttribute("data-tab");
      document.getElementById(tabId).style.display = "block";
    });
  });

  document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    const selectedTab = tab.getAttribute("data-tab");
    const subTabContainer = document.getElementById("pije-tabs-container");

    // Fshih nën-tabs fillimisht
    subTabContainer.style.display = "none";
    document.querySelectorAll("#pije-tabs-container .tab-content").forEach(content => {
      content.style.display = "none";
    });

    // Nëse klikohet PIJE, shfaq nën-tabs dhe 'kafe' si e parazgjedhur
    if (selectedTab === "pije") {
      subTabContainer.style.display = "block";

      // Aktive: kafe
      document.querySelectorAll(".sub-tab").forEach(btn => btn.classList.remove("active"));
      const defaultSubTab = document.querySelector(".sub-tab[data-subtab='kafe']");
      defaultSubTab.classList.add("active");
      document.getElementById("kafe").style.display = "block";
    }
  });
});

// Funksionaliteti për nën-tabs
document.querySelectorAll(".sub-tab").forEach(button => {
  button.addEventListener("click", () => {
    // Hiq 'active' nga të tjerët
    document.querySelectorAll(".sub-tab").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    // Fshih të gjitha .tab-content
    document.querySelectorAll("#pije-tabs-container .tab-content").forEach(content => {
      content.style.display = "none";
    });

    // Shfaq përmbajtjen për sub-tab-in e zgjedhur
    const subtabId = button.getAttribute("data-subtab");
    document.getElementById(subtabId).style.display = "block";
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".gallery .image img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.querySelector(".lightbox .close");

  images.forEach(img => {
    img.addEventListener("click", () => {
      lightbox.style.display = "flex";
      lightboxImg.src = img.src;
    });
  });

  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  // Mbylle lightbox kur klikohet jashtë fotos
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = "none";
    }
  });
});
