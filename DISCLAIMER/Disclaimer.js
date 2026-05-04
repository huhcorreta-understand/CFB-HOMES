//RICH SECTION STARTS //

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('in-view');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.animate-left, .animate-right, .animate-rich').forEach(el => {
    observer.observe(el);
});

//RICH SECTION ENDS //

//DISCLAIMER SECTION STARTS //
function revealDisclaimer() {
    const section = document.querySelector(".website-disclaimer");
    const position = section.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.2;

    if (position < screenPos) {
        section.classList.add("show");
    }
}

window.addEventListener("scroll", revealDisclaimer);
window.addEventListener("load", revealDisclaimer);

//DISCLAIMER SECTION ENDS //


//TESTIMONIAL SECTION FORM START //

document.querySelectorAll("input[required], textarea[required]").forEach(field => {

  field.addEventListener("blur", function () {
    if (this.value.trim() === "") {
      this.classList.add("invalid");
      this.nextElementSibling.style.display = "block";
    } else {
      this.classList.remove("invalid");
      this.nextElementSibling.style.display = "none";
    }
  });

});

document.addEventListener("DOMContentLoaded", function () {

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        if (entry.target.classList.contains("from-bottom")) {
          entry.target.classList.add("show");
        }

        if (entry.target.classList.contains("fade-down")) {
          setTimeout(() => entry.target.classList.add("show"), 300);
        }

        if (entry.target.classList.contains("fade-up")) {
          setTimeout(() => entry.target.classList.add("show"), 600);
        }
      });
    },
    { threshold: 0.2 }
  );

  document
    .querySelectorAll(".from-bottom, .fade-down, .fade-up")
    .forEach(el => observer.observe(el));

});

//TESTIMONIAL SECTION FORM END //

//FOOTER SECTION START //

const footerObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

document
  .querySelectorAll(".footer-animate")
  .forEach(el => footerObserver.observe(el));

//FOOTER SECTION  END //