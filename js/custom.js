"use strict";

const body = document.body;
const menuButton = document.querySelector(".menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");
const closeButton = document.querySelector(".menu-close");
const navLinks = document.querySelectorAll(".desktop-nav a, .mobile-menu a");
const cartButton = document.querySelector(".cart-btn");
const cartCount = document.querySelector(".cart-count");

let cartValue = 0;

window.addEventListener("load", () => {
  body.classList.add("is-loaded");
});

const openMenu = () => {
  if (!mobileMenu || !menuButton) return;

  body.classList.add("menu-open");
  mobileMenu.classList.add("is-open");
  mobileMenu.setAttribute("aria-hidden", "false");
  menuButton.setAttribute("aria-expanded", "true");
};

const closeMenu = () => {
  if (!mobileMenu || !menuButton) return;

  body.classList.remove("menu-open");
  mobileMenu.classList.remove("is-open");
  mobileMenu.setAttribute("aria-hidden", "true");
  menuButton.setAttribute("aria-expanded", "false");
};

if (menuButton) {
  menuButton.addEventListener("click", openMenu);
}

if (closeButton) {
  closeButton.addEventListener("click", closeMenu);
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
    closeMenu();
  });
});

if (cartButton && cartCount) {
  cartButton.addEventListener("click", () => {
    cartValue += 1;
    cartCount.textContent = cartValue;
    cartCount.classList.add("is-show");

    cartButton.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.15)" },
        { transform: "scale(1)" }
      ],
      {
        duration: 420,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    );
  });
}

document.addEventListener("click", (event) => {
  const target = event.target;
  const isMenuOpen = mobileMenu?.classList.contains("is-open");
  const isInsideMenu = mobileMenu?.contains(target);
  const isMenuButton = menuButton?.contains(target);

  if (isMenuOpen && !isInsideMenu && !isMenuButton) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

const shopButton = document.querySelector(".shop-btn");

if (shopButton) {
  shopButton.addEventListener("click", () => {
    shopButton.animate(
      [
        { transform: "translateY(0)" },
        { transform: "translateY(-4px)" },
        { transform: "translateY(0)" }
      ],
      {
        duration: 420,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    );
  });
}