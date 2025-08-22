/*!
 * Start Bootstrap - Creative v7.0.7 (https://startbootstrap.com/theme/creative)
 * Copyright 2013-2023 Start Bootstrap
 * Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-creative/blob/master/LICENSE)
 */
//
// Scripts
//

window.addEventListener("DOMContentLoaded", (event) => {
  // Navbar shrink function
  var navbarShrink = function () {
    const navbarCollapsible = document.body.querySelector("#mainNav");
    if (!navbarCollapsible) {
      return;
    }
    if (window.scrollY === 0) {
      navbarCollapsible.classList.remove("navbar-shrink");
    } else {
      navbarCollapsible.classList.add("navbar-shrink");
    }
  };

  // Shrink the navbar
  navbarShrink();

  // Shrink the navbar when page is scrolled
  document.addEventListener("scroll", navbarShrink);

  // Activate Bootstrap scrollspy on the main nav element
  const mainNav = document.body.querySelector("#mainNav");
  if (mainNav) {
    new bootstrap.ScrollSpy(document.body, {
      target: "#mainNav",
      rootMargin: "0px 0px -40%",
    });
  }

  // Collapse responsive navbar when toggler is visible
  const navbarToggler = document.body.querySelector(".navbar-toggler");
  const responsiveNavItems = [].slice.call(
    document.querySelectorAll("#navbarResponsive .nav-link")
  );
  responsiveNavItems.map(function (responsiveNavItem) {
    responsiveNavItem.addEventListener("click", () => {
      if (window.getComputedStyle(navbarToggler).display !== "none") {
        navbarToggler.click();
      }
    });
  });

  // Activate SimpleLightbox plugin for portfolio items
  new SimpleLightbox({
    elements: "#portfolio a.portfolio-box",
  });
});

fetch(
  "https://script.google.com/macros/s/AKfycbyfoFKo0ia1Oao9UUOktqn0Oij61-QZcq7A5Sh146wDuAfejhax0v2QJ5SE7rgHmknR/exec"
)
  .then((res) => res.json())
  .then((products) => {
    const container = document.getElementById("portfolio-row");
    const detailSection = document.getElementById("product-detail");

    products.forEach((product) => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <div class="card-inner">
          <img src="./assets/img/products/${product.img_name[0]}" 
              alt="${product.產品名稱}"
              style="width:100%; height:300px; object-fit:cover;" />
          <h3 class="product-title">${product.產品名稱}</h3>
          <div class="overlay">
            <p>產品名稱：${product.產品名稱}</p>
            <p>產品分類: ${product.產品分類}</p>
            <p>產地: ${product.產地}</p>
            <p>烘焙度: ${product.烘焙度}</p>
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        const carouselInner = document.getElementById("detail-carousel-inner");
        const carouselIndicators = document.getElementById(
          "detail-carousel-indicators"
        );

        carouselInner.innerHTML = "";
        carouselIndicators.innerHTML = "";

        (product.img_name || []).forEach((img, index) => {
          const div = document.createElement("div");
          div.className = "carousel-item" + (index === 0 ? " active" : "");
          div.innerHTML = `<img src="./assets/img/products/${img}" class="d-block w-100" alt="${product.產品名稱}">`;
          carouselInner.appendChild(div);

          const button = document.createElement("button");
          button.type = "button";
          button.setAttribute("data-bs-target", "#detailCarousel");
          button.setAttribute("data-bs-slide-to", index);
          if (index === 0) button.className = "active";
          button.setAttribute("aria-current", index === 0 ? "true" : "false");
          button.setAttribute("aria-label", `Slide ${index + 1}`);
          carouselIndicators.appendChild(button);
        });

        document.getElementById("detail-name").textContent = product.產品名稱;
        document.getElementById("detail-intro").textContent = product.產品介紹;
        document.getElementById("detail-type").textContent = product.產品分類;
        document.getElementById("detail-origin").textContent = product.產地;
        document.getElementById("detail-Shelf_Life").textContent =
          product.保存期限;
        document.getElementById("detail-roast").textContent = product.烘焙度;

        const specsList = document.getElementById("detail-specs");
        specsList.innerHTML = "";
        (product.specs || []).forEach((spec) => {
          const li = document.createElement("li");
          li.className = "list-group-item";
          li.innerHTML = `
            <span>${spec.產品規格}(${spec.規格名稱})</span>
            <strong>$${spec.總價}</strong>
            ${
              spec.備註
                ? `<span style="color:red; margin-left:5px;">${spec.備註}</span>`
                : ""
            }
          `;
          specsList.appendChild(li);
        });

        detailSection.classList.remove("d-none");
        detailSection.scrollIntoView({ behavior: "smooth" });
      });

      container.appendChild(card);
    });
  })
  .catch((err) => {
    console.error("Fetch error:", err);
  });
