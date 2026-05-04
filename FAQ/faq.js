//FAQ SECTION STARTS //

const accordions = document.querySelectorAll(".accordion-item");

accordions.forEach(item => {
    const header = item.querySelector(".accordion-header");
    const content = item.querySelector(".accordion-content");

    // page load par pehla accordion open
    if(item.classList.contains("active")) {
        content.style.display = "block";
    }

    header.addEventListener("click", () => {
        // toggle current accordion
        item.classList.toggle("active");
        content.style.display = item.classList.contains("active") ? "block" : "none";
    });
});
 
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                // Animate left text
                const left = entry.target.querySelector('.faq-left');
                if(left) left.classList.add('active');

                // Animate accordion items with stagger
                const items = entry.target.querySelectorAll('.accordion-item');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('active');
                    }, index * 150); // 150ms delay for each item
                });

                observer.unobserve(entry.target); // animate only once
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.faq-container').forEach(container => {
        observer.observe(container);
    });
});


//FAQ SECTION END //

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

