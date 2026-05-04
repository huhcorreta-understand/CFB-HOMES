//HEADER SECTION STARTS //

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('in-view');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.animate-header').forEach(el => {
    observer.observe(el);
});

//HEADER SECTION END //

//RICH SECTION START //

document.addEventListener("DOMContentLoaded", function() {

    // Create the observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target); // optional: stop observing after animation
            }
        });
    }, { threshold: 0.2 });

    // Observe all elements with animation class
    const animatedElements = document.querySelectorAll('.animate-rich, .animate-left, .animate-right');
    animatedElements.forEach(el => observer.observe(el));

});

//RICH SECTION END //
document.addEventListener("DOMContentLoaded", function() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target); // stop observing once visible
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.animate-card').forEach(el => observer.observe(el));
});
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