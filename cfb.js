//NAVBAR STARTS//



//NAVBAR ENDS //

//SCROLL BAR STARTS //
const marquee = document.getElementById('scrollbar');
const track = marquee.querySelector('.scrollbar__track');

marquee.addEventListener('mouseenter', () => {
  track.style.animationPlayState = 'paused';
});

marquee.addEventListener('mouseleave', () => {
  track.style.animationPlayState = 'running';
});

//SCROLL BAR END //


// HEADER SECTION START //

function restartHeaderAnimation() {
  const section = document.querySelector(".website-header");

  section.classList.remove("show");
  void section.offsetWidth;
  section.classList.add("show");
}

window.addEventListener("load", restartHeaderAnimation);

setInterval(restartHeaderAnimation, 14000);

// HEADER SECTION END //


//ABOUT SECTION START //

function revealAbout() {
  const section = document.querySelector(".website-about");
  const sectionPos = section.getBoundingClientRect().top;
  const screenPos = window.innerHeight / 1.2;

  if (sectionPos < screenPos) {
    section.classList.add("show");
  }
}

window.addEventListener("scroll", revealAbout);
window.addEventListener("load", revealAbout);

//ABOUT SECTION END //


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

//HOUSING SECTION START //

function revealHousing() {
  const section = document.querySelector(".website-housing");
  const sectionPos = section.getBoundingClientRect().top;
  const screenPos = window.innerHeight / 1.2;

  if (sectionPos < screenPos) {
    section.classList.add("show");
  }
}

window.addEventListener("scroll", revealHousing);
window.addEventListener("load", revealHousing);

//HOUSING SECTION END //

// CUSTOMER SECTION STARTS //

function revealCustomer() {
  const section = document.querySelector(".website-customer");
  const position = section.getBoundingClientRect().top;
  const screenPos = window.innerHeight / 1.2;

  if (position < screenPos) {
    section.classList.add("show");
  }
}

window.addEventListener("scroll", revealCustomer);
window.addEventListener("load", revealCustomer);

//CUSTOMER SECTION ENDS //  


// BLOG SECION STARTS //
function revealBlog() {
  const section = document.querySelector(".website-blog");
  const sectionPos = section.getBoundingClientRect().top;
  const screenPos = window.innerHeight / 1.2;

  if (sectionPos < screenPos) {
    section.classList.add("show");
  }
}

window.addEventListener("scroll", revealBlog);
window.addEventListener("load", revealBlog);

var swiper = new Swiper(".blog-swiper", {
  slidesPerView: 3,
  spaceBetween: 28,
  slidesPerGroup: 3,
  speed: 500, // <-- Smooth transition

  navigation: {
    nextEl: ".blog-next",
    prevEl: ".blog-prev",
  }
});


//BLOG SECTION END //  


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

