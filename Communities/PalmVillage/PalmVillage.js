
//HEADER SECTION START //

const header = document.querySelector('.website-header');
const headerElements = header.querySelectorAll('.header-container-img, .header-container-text h2, .header-container-text p, .header-btn, .header-bottom');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        headerElements.forEach(el => el.classList.add('visible'));
      } else {
        headerElements.forEach(el => el.classList.remove('visible'));
      }
    });
  }, { threshold: 0.1 });

  observer.observe(header);
}


//HEADER SECTION END //

//CONTACTBAR SECTION START //

document.addEventListener("DOMContentLoaded", function() {
  const contactItems = document.querySelectorAll('.fade-contact');

  if ('IntersectionObserver' in window) { // Check if supported
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Stop observing once animated
        }
      });
    }, { threshold: 0.1 });

    contactItems.forEach(item => observer.observe(item));
  } else {
    // Fallback: just show items without animation
    contactItems.forEach(item => item.classList.add('active'));
  }
});


//CONTACTBAR SECTION END // 

//RICH SECTION START // 

const richSection = document.querySelector('.website-rich');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optionally unobserve after animation
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2 // triggers when 20% of section is visible
  }
);

observer.observe(richSection);

//RICH SECTION END // 

//IMAGES SECTION START // 

document.addEventListener("DOMContentLoaded", function () {
  // Check if IntersectionObserver is supported
  if ('IntersectionObserver' in window) {
    const imageCards = document.querySelectorAll('.image-card-1');

    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // stop observing after animation
          }
        });
      },
      { threshold: 0.2 }
    );

    imageCards.forEach(card => observer.observe(card));

  } else {
    // Fallback: If not supported, just show all cards
    document.querySelectorAll('.image-card-1').forEach(card => {
      card.classList.add('visible');
    });
  }
});

//IMAGES SECTION END // 

//REVEAL SECTION START // 

document.addEventListener("DOMContentLoaded", function () {
  const revealSection = document.querySelector(".website-reveal");
  const leftImg = document.querySelector(".reveal-before img.left");
  const rightImg = document.querySelector(".reveal-before img.right");
  const heading = document.querySelector(".reveal-text h1");


  function resetAnimations() {
    leftImg.classList.remove("left");
    rightImg.classList.remove("right");
    heading.style.opacity = "0";
    heading.style.transform = "translateY(30px)";
  }


  function playAnimations() {
    leftImg.classList.add("left");
    rightImg.classList.add("right");
    heading.style.animation = "none";
    void heading.offsetWidth;
    heading.style.animation = "textFadeIn 1s ease forwards";
    heading.style.animationDelay = "1s";
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        resetAnimations();
        setTimeout(playAnimations, 100);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(revealSection);
});

//REVEAL SECTION END // 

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