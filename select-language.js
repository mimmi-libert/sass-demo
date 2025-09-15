selectLanguage = () => {
  const button = document.getElementById("languageDropdown");
  const menu = document.getElementById("languageList");
  const wrapper = document.querySelector(".select-language-wrapper");

  // Handle errors
  if (!button || !menu || !wrapper) {
    console.warn("Language dropdown elements not found");
    return;
  }

  function toggleMenu(open) {
    menu.style.display = open ? "flex" : "none";
    button.setAttribute("aria-expanded", open);
    wrapper.classList.toggle("open", open);

    // Focus management
    if (open) {
      const firstItem = menu.querySelector("a");
      if (firstItem) {
        setTimeout(() => firstItem.focus(), 10);
      }
    }
  }

  // Button click handler
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = button.getAttribute("aria-expanded") === "true";
    toggleMenu(!isOpen);
  });

  // Menu item click handler
  menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      toggleMenu(false);
    }
  });

  // Arrow key navigation
  menu.addEventListener("keydown", (e) => {
    const items = menu.querySelectorAll("a");
    const currentIndex = Array.from(items).indexOf(document.activeElement);

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        const nextIndex = (currentIndex + 1) % items.length;
        items[nextIndex].focus();
        break;
      case "ArrowUp":
        e.preventDefault();
        const prevIndex =
          currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
        items[prevIndex].focus();
        break;
      case "Home":
        e.preventDefault();
        items[0].focus();
        break;
      case "End":
        e.preventDefault();
        items[items.length - 1].focus();
        break;
    }
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!wrapper.contains(e.target)) {
      toggleMenu(false);
    }
  });

  // Close when clicking on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      toggleMenu(false);
      button.focus();
    }
  });

  // Close on tabbing away
  wrapper.addEventListener("focusout", (e) => {
    setTimeout(() => {
      if (!wrapper.contains(document.activeElement)) {
        toggleMenu(false);
      }
    }, 0);
  });
};

selectLanguage();
