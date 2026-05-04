// HEADER SECTION START //
const header = document.querySelector('.website-header');
const headerElements = header.querySelectorAll('h1, ul.breadcrumb');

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

// HEADER SECTION END //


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

//PROCESS SECTION START // 

document.addEventListener('DOMContentLoaded', () => {
    const processSection = document.querySelector('.process-container');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    observer.observe(processSection);
});

//PROCESS SECTION END // 

//SERVICES SECTION START // 

document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.services-left, .services-right').forEach(el => {
        observer.observe(el);
    });
});

//SERVICES SECTION END // 

// CLIENT SECTION START //

var swiper = new Swiper(".myClientsSwiper", {
    slidesPerView: 3,
    spaceBetween: 20,
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        renderBullet: function (index, className) {
            if (index < 6) {  
                return '<span class="' + className + '"></span>';
            } else {
                return "";
            }
        }
    },
    breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 3 },
    }
});

document.addEventListener("DOMContentLoaded", () => {

  const section = document.querySelector(".website-clients");
  const cards = document.querySelectorAll(".client-card");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      cards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add("active");
        }, index * 200); // sequence delay
      });

      observer.unobserve(section); // sirf 1 dafa
    });
  }, { threshold: 0.4 });

  observer.observe(section);
});


// CLIENT SECTION END //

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