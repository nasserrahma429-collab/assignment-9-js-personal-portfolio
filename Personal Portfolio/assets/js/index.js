var htmlEl = document.documentElement;
var themeBtn = document.getElementById("theme-toggle-button");
var themeCircle = document.querySelector(".theme-toggle-circle");

function applyThemeState() {
  var isDark = htmlEl.classList.contains("dark");

  if (themeBtn) {
    themeBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
  }

  if (themeCircle) {
    themeCircle.style.transition = "transform 0.3s ease";
    if (isDark) {
      themeCircle.style.transform = "translateX(5px)";
    } else {
      themeCircle.style.transform = "translateX(0px)";
    }
  }
}

applyThemeState();

if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    htmlEl.classList.toggle("dark");
    applyThemeState();
  });
}

var sections = document.querySelectorAll("section[id]");
var navLinks = document.querySelectorAll("#header .nav-links a[href^='#']");

function updateActiveNav() {
  var currentId = "";
  var scrollPos = window.scrollY + 140;

  for (var i = 0; i < sections.length; i++) {
    var sec = sections[i];
    var secTop = sec.offsetTop;
    var secHeight = sec.offsetHeight;

    if (scrollPos >= secTop && scrollPos < secTop + secHeight) {
      currentId = sec.getAttribute("id");
    }
  }

  for (var j = 0; j < navLinks.length; j++) {
    var link = navLinks[j];
    var href = link.getAttribute("href");

    link.classList.remove("active", "text-primary", "font-bold");

    if (currentId && href === "#" + currentId) {
      link.classList.add("active", "text-primary", "font-bold");
    }
  }
}

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);



var portfolioGrid = document.getElementById("portfolio-grid");
var portfolioItems = document.querySelectorAll("#portfolio-grid .portfolio-item");
var portfolioTabs = document.querySelectorAll("[data-filter], [data-category-btn], [data-tab], .portfolio-tab, .filter-btn");

function setActiveTab(clickedTab) {
  for (var i = 0; i < portfolioTabs.length; i++) {
    portfolioTabs[i].classList.remove("active", "bg-primary", "text-white");
    portfolioTabs[i].setAttribute("aria-selected", "false");
  }

  if (clickedTab) {
    clickedTab.classList.add("active", "bg-primary", "text-white");
    clickedTab.setAttribute("aria-selected", "true");
  }
}

function filterPortfolioCards(filterVal) {
  for (var i = 0; i < portfolioItems.length; i++) {
    var card = portfolioItems[i];
    var cardCat = card.getAttribute("data-category") || "";

    if (!filterVal || filterVal === "all" || cardCat === filterVal) {
      card.style.display = "";
      card.classList.remove("hidden");
    } else {
      card.style.display = "none";
      card.classList.add("hidden");
    }
  }
}

for (var i = 0; i < portfolioTabs.length; i++) {
  portfolioTabs[i].addEventListener("click", function (e) {
    e.preventDefault();
    var filterVal =
      this.getAttribute("data-filter") ||
      this.getAttribute("data-category-btn") ||
      this.getAttribute("data-tab") ||
      "all";

    setActiveTab(this);
    filterPortfolioCards(filterVal);
  });
}



var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll("#testimonials-carousel .testimonial-card");
var prevBtn = document.querySelector("[data-carousel-prev], .prev-testimonial, .testimonial-prev, #prev-testimonial");
var nextBtn = document.querySelector("[data-carousel-next], .next-testimonial, .testimonial-next, #next-testimonial");
var dots = document.querySelectorAll("[data-carousel-dot], .testimonial-dot, .carousel-dot");

var currentIndex = 0;

function getVisibleCardsCount() {
  if (window.innerWidth >= 1024) {
    return 3; // lg:w-1/3
  }
  if (window.innerWidth >= 640) {
    return 2; // sm:w-1/2
  }
  return 1; // w-full
}

function updateCarousel() {
  if (!carousel || cards.length === 0) {
    return;
  }

  var visibleCount = getVisibleCardsCount();
  var maxIndex = cards.length - visibleCount;
  if (maxIndex < 0) {
    maxIndex = 0;
  }

  if (currentIndex < 0) {
    currentIndex = maxIndex;
  } else if (currentIndex > maxIndex) {
    currentIndex = 0;
  }

  var stepPercent = 100 / visibleCount;
  var movePercent = currentIndex * stepPercent;

  carousel.style.transform = "translateX(" + movePercent + "%)";

  for (var i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active", "bg-primary");
    if (i === currentIndex) {
      dots[i].classList.add("active", "bg-primary");
    }
  }
}

if (prevBtn) {
  prevBtn.addEventListener("click", function () {
    currentIndex = currentIndex - 1;
    updateCarousel();
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", function () {
    currentIndex = currentIndex + 1;
    updateCarousel();
  });
}

for (var d = 0; d < dots.length; d++) {
  (function (idx) {
    dots[idx].addEventListener("click", function () {
      currentIndex = idx;
      updateCarousel();
    });
  })(d);
}

window.addEventListener("resize", updateCarousel);
updateCarousel();

// 5) Customize Sidebar (Gear Icon)
var gearBtn = document.querySelector("[data-customize-toggle], .customize-toggle, .gear-btn, .fa-gear, .fa-cog");
if (gearBtn && gearBtn.tagName !== "BUTTON" && gearBtn.closest("button")) {
  gearBtn = gearBtn.closest("button");
}

var customSidebar = document.querySelector("#customize-sidebar, .customize-sidebar, [data-customize-sidebar]");

if (gearBtn && customSidebar) {
  gearBtn.addEventListener("click", function () {
    customSidebar.classList.toggle("translate-x-0");
    customSidebar.classList.toggle("hidden");
    customSidebar.classList.toggle("open");
  });
}

var colorButtons = document.querySelectorAll("[data-theme-color], [data-color]");
for (var c = 0; c < colorButtons.length; c++) {
  colorButtons[c].addEventListener("click", function () {
    var chosenColor = this.getAttribute("data-theme-color") || this.getAttribute("data-color");
    if (chosenColor) {
      document.documentElement.style.setProperty("--color-primary", chosenColor);
      document.documentElement.style.setProperty("--primary", chosenColor);
    }
  });
}

// تغيير الخط
var fontButtons = document.querySelectorAll("[data-font-family], [data-font]");
for (var f = 0; f < fontButtons.length; f++) {
  fontButtons[f].addEventListener("click", function () {
    var chosenFont = this.getAttribute("data-font-family") || this.getAttribute("data-font");
    if (chosenFont) {
      document.body.style.fontFamily = chosenFont;
    }
  });
}


var scrollTopBtn = document.querySelector("#scroll-to-top, .scroll-to-top, [data-scroll-top]");

window.addEventListener("scroll", function () {
  if (!scrollTopBtn) {
    return;
  }
  if (window.scrollY > 300) {
    scrollTopBtn.classList.remove("opacity-0", "pointer-events-none", "hidden");
    scrollTopBtn.style.display = "flex";
  } else {
    scrollTopBtn.classList.add("opacity-0", "pointer-events-none");
  }
});

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}