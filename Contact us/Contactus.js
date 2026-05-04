
// HOUSING SECTION START //
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                // Animate left and right container
                const left = entry.target.querySelector('.housing-left');
                const right = entry.target.querySelector('.housing-right');

                if(left) left.classList.add('active');
                if(right) {
                    right.classList.add('active');

                    // Stagger buttons inside right container
                    const buttons = right.querySelectorAll('.housing-buttons a');
                    buttons.forEach((btn, index) => {
                        setTimeout(() => {
                            btn.classList.add('active');
                        }, index * 150); // 150ms stagger
                    });
                }

                observer.unobserve(entry.target); // animate only once
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.housing-container').forEach(container => {
        observer.observe(container);
    });
});

// HOUSING SECTION END //

// CONTACT SECTION START //

document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                const children = entry.target.querySelectorAll('h3, p, .contact-form');
                children.forEach((el, index) => {
                    setTimeout(() => {
                        el.classList.add('active'); // trigger animation with delay
                    }, index * 200); // 200ms stagger between elements
                });
                observer.unobserve(entry.target); // animate once
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.contact-container').forEach(container => {
        observer.observe(container);
    });
});

// CONTACT SECTION END //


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

