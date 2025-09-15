// Function that enables the responsive menu to be shown / hidden
const responsiveMenu = () => {
  const menuButton = document.querySelector("#responsive-menu-button");
  const menu = document.querySelector("#responsive-menu");
  const overlay = document.querySelector("#overlay");

  // Handle errors
  if (!menuButton || !menu || !overlay) {
    console.warn("Responsive menu elements not found");
    return;
  }

  const menuLinks = menu.querySelectorAll(".responsive-menu__link");

  const closeIcon = `<svg width="32" height="24" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.00006 10.8667L2.46673 17.4C2.22229 17.6444 1.91118 17.7667 1.5334 17.7667C1.15562 17.7667 0.844509 17.6444 0.600065 17.4C0.35562 17.1556 0.233398 16.8444 0.233398 16.4667C0.233398 16.0889 0.35562 15.7778 0.600065 15.5333L7.1334 9L0.600065 2.46667C0.35562 2.22223 0.233398 1.91112 0.233398 1.53334C0.233398 1.15556 0.35562 0.844448 0.600065 0.600004C0.844509 0.355559 1.15562 0.233337 1.5334 0.233337C1.91118 0.233337 2.22229 0.355559 2.46673 0.600004L9.00006 7.13334L15.5334 0.600004C15.7778 0.355559 16.089 0.233337 16.4667 0.233337C16.8445 0.233337 17.1556 0.355559 17.4001 0.600004C17.6445 0.844448 17.7667 1.15556 17.7667 1.53334C17.7667 1.91112 17.6445 2.22223 17.4001 2.46667L10.8667 9L17.4001 15.5333C17.6445 15.7778 17.7667 16.0889 17.7667 16.4667C17.7667 16.8444 17.6445 17.1556 17.4001 17.4C17.1556 17.6444 16.8445 17.7667 16.4667 17.7667C16.089 17.7667 15.7778 17.6444 15.5334 17.4L9.00006 10.8667Z" fill="currentColor"/>
                      </svg>`;

  const menuIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="24" viewBox="0 0 36 24" fill="none">
                        <path d="M2.00001 24C1.43334 24 0.958674 23.808 0.576007 23.424C0.19334 23.04 0.00134023 22.5653 6.89654e-06 22C-0.00132644 21.4347 0.190674 20.96 0.576007 20.576C0.96134 20.192 1.43601 20 2.00001 20H34C34.5667 20 35.042 20.192 35.426 20.576C35.81 20.96 36.0013 21.4347 36 22C35.9987 22.5653 35.8067 23.0407 35.424 23.426C35.0413 23.8113 34.5667 24.0027 34 24H2.00001ZM2.00001 14C1.43334 14 0.958674 13.808 0.576007 13.424C0.19334 13.04 0.00134023 12.5653 6.89654e-06 12C-0.00132644 11.4347 0.190674 10.96 0.576007 10.576C0.96134 10.192 1.43601 10 2.00001 10H34C34.5667 10 35.042 10.192 35.426 10.576C35.81 10.96 36.0013 11.4347 36 12C35.9987 12.5653 35.8067 13.0407 35.424 13.426C35.0413 13.8113 34.5667 14.0027 34 14H2.00001ZM2.00001 4C1.43334 4 0.958674 3.808 0.576007 3.424C0.19334 3.04 0.00134023 2.56533 6.89654e-06 2C-0.00132644 1.43467 0.190674 0.96 0.576007 0.576C0.96134 0.192 1.43601 0 2.00001 0H34C34.5667 0 35.042 0.192 35.426 0.576C35.81 0.96 36.0013 1.43467 36 2C35.9987 2.56533 35.8067 3.04067 35.424 3.426C35.0413 3.81133 34.5667 4.00267 34 4H2.00001Z" fill="currentColor"/>
                      </svg>`;

  const toggleMenu = () => {
    const isOpen = menu.classList.contains("show");
    menu.classList.toggle("show");
    overlay.classList.toggle("hidden");
    updateMenuIcon();
    menuButton.setAttribute("aria-expanded", !isOpen);

    // Prevent body scroll when menu is open
    document.body.style.overflow = !isOpen ? "hidden" : "";

    // Focus management
    if (!isOpen) {
      const firstLink = menuLinks[0];
      if (firstLink) {
        setTimeout(() => firstLink.focus(), 10);
      }
    }
  };

  const closeMenu = () => {
    menu.classList.remove("show");
    overlay.classList.add("hidden");
    menuButton.setAttribute("aria-expanded", "false");
    updateMenuIcon();

    // Restore body scroll
    document.body.style.overflow = "";
  };

  // Switches the menu icons
  const updateMenuIcon = () => {
    menuButton.innerHTML = menu.classList.contains("show")
      ? closeIcon
      : menuIcon;
  };

  // Toggles the menu when menu button is clicked
  menuButton.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Arrow key navigation for menu items
  menu.addEventListener("keydown", (e) => {
    const links = Array.from(menuLinks);
    const currentIndex = links.indexOf(document.activeElement);

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        const nextIndex = (currentIndex + 1) % links.length;
        links[nextIndex].focus();
        break;
      case "ArrowUp":
        e.preventDefault();
        const prevIndex =
          currentIndex <= 0 ? links.length - 1 : currentIndex - 1;
        links[prevIndex].focus();
        break;
      case "Home":
        e.preventDefault();
        links[0].focus();
        break;
      case "End":
        e.preventDefault();
        links[links.length - 1].focus();
        break;
    }
  });

  // Listens for clicks anywhere on the page
  document.addEventListener("click", (e) => {
    const isClickInsideMenu =
      menu.contains(e.target) || menuButton.contains(e.target);

    if (!isClickInsideMenu && menu.classList.contains("show")) {
      closeMenu();
    }
  });

  // Escape key support
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("show")) {
      closeMenu();
      menuButton.focus();
    }
  });

  // Tab trapping on last menu link
  const lastLink = menuLinks[menuLinks.length - 1];
  if (lastLink) {
    lastLink.addEventListener("keydown", (e) => {
      if (e.key === "Tab" && !e.shiftKey) {
        e.preventDefault();
        menuButton.focus();
      }
    });
  }
};

responsiveMenu();
