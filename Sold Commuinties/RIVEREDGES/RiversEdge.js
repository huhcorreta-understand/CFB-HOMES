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
    threshold: 0.2 
  }
);

observer.observe(richSection);

//RICH SECTION END // 


//IMAGES SECTION START // 

document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".reveal-card");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    cards.forEach(card => observer.observe(card));
});

//IMAGES SECTION END // 

//SITEPLAN SECTION START // 

document.addEventListener("DOMContentLoaded", function() {
    const sitePlanSection = document.querySelector('.website-plan');
    
    if (sitePlanSection && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if(entry.isIntersecting){
                    entry.target.classList.add('show');
                    observer.unobserve(entry.target); // animate once
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(sitePlanSection);
    }
});

//SITEPLAN SECTION END // 

//BLOG SECTION START // 
document.addEventListener("DOMContentLoaded", function () {
  if ('IntersectionObserver' in window) {

    // Animate the blog title
    const blogTitle = document.querySelector('.website-blog h2');
    const blogCards = document.querySelectorAll('.blog-card');

    const observerTitle = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);

          // Stagger cards after title animation
          blogCards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('visible');
            }, index * 200); // 0.2s delay per card
          });
        }
      });
    }, { threshold: 0.2 });

    if (blogTitle) observerTitle.observe(blogTitle);

  } else {
    // fallback for older browsers
    document.querySelector('.website-blog h2').classList.add('visible');
    document.querySelectorAll('.blog-card').forEach(card => card.classList.add('visible'));
  }
});

//BLOG SECTION END // 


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

//INTREST SECTION START //

document.addEventListener("DOMContentLoaded", function() {
    const interestSection = document.querySelector('.website-intrestbar');
    
    if (interestSection && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if(entry.isIntersecting){
                    entry.target.classList.add('show');
                    observer.unobserve(entry.target); // animate once
                }
            });
        }, { threshold: 0.2 });
        
        observer.observe(interestSection);
    }
});

//INTREST SECTION END //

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