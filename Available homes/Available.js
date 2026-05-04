// HEADER SECTION START //

document.addEventListener("DOMContentLoaded", function () {
    
    const h2 = document.querySelector(".animate-h2");
    const btn = document.querySelector(".animate-btn");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {

                // Add animation class
                h2.classList.add("show");

                setTimeout(() => {
                    btn.classList.add("show");
                }, 300); // H2 ke baad button

                observer.disconnect(); // Animation repeat na ho
            }
        });
    });

    observer.observe(document.querySelector(".website-header"));
});

//HEADER SECTION END //


//HOMESITE SECTION START // 

document.addEventListener("DOMContentLoaded", function () {
  if ('IntersectionObserver' in window) {
    const homeCards = document.querySelectorAll('.home-card');

    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // stop observing after animation
          }
        });
      },
      { threshold: 0.2 } // triggers when 20% visible
    );

    homeCards.forEach(card => observer.observe(card));
  } else {
    // Fallback for older browsers
    document.querySelectorAll('.home-card').forEach(card => card.classList.add('visible'));
  }
});

//HOMESITE SECTION END // 

//ABOUT SECTION START // 
document.addEventListener("DOMContentLoaded", function () {
  if ('IntersectionObserver' in window) {
    const aboutSections = document.querySelectorAll('.website-about');

    aboutSections.forEach(section => {
      const title = section.querySelector('h2');
      const text = section.querySelector('p');
      const btn = section.querySelector('.about-btn');
      const img = section.querySelector('img');

      const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Animate title first
            title.classList.add('visible');

            // Animate text, button, and image together after 0.2s
            setTimeout(() => {
              text.classList.add('visible');
              btn.classList.add('visible');
              img.classList.add('visible'); // now image comes with text
            }, 200);

            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      observer.observe(section);
    });
  } else {
    document.querySelectorAll('.website-about').forEach(section => {
      section.querySelectorAll('h2, p, .about-btn, img').forEach(el => el.classList.add('visible'));
    });
  }
});

//ABOUT SECTION END //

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