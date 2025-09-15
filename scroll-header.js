// Function that adds the class scrolled-down to header when window is scrolled down.
const scrollHeader = () => {
  const header = document.querySelector(".site-header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 10) {
      header.classList.add("scrolled-down");
    } else {
      header.classList.remove("scrolled-down");
    }
  });
};

scrollHeader();
