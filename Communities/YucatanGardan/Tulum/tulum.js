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

//APPOINTEMENT SECTION START //

const apptSection = document.querySelector('.website-appointment');
const apptItems = apptSection.querySelectorAll('.appointment-title, .appointment-btn');

const observer2 = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            apptItems.forEach(el => el.classList.add('appt-visible'));
        } else {
            apptItems.forEach(el => el.classList.remove('appt-visible'));
        }
    });
},{ threshold: 0.2 });

observer2.observe(apptSection);

//APPOINTEMENT SECTION END //

//IMAGES SECTION START //

const imageSection = document.querySelector('.website-images');
const imageCard = document.querySelector('.image-card-1');

const observer3 = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            imageCard.classList.add('image-card-visible');
        }
    });
},{ threshold: 0.2 });

observer3.observe(imageSection);

//IMAGES SECTION END //

//=== ELEVATION SECTION STARTS ===//

const images = [
    { title: "ELEVATION A", url: "images/ElevationA.webp" },
    { title: "FLOOR PLAN ", url: "images/Floorplans.webp" },

    { title: "ELEVATION B", url: "images/ElevationB.webp" },
    { title: "FLOOR PLAN ", url: "images/Floorplans.webp" },
    { title: "SECOND FLOOR ", url: "images/secondfloor.webp" }

];

let index = 0;
let scale = 1;

const img = document.getElementById("houseImage");
const title = document.getElementById("imageTitle");
const prev = document.getElementById("prevBtn");
const next = document.getElementById("nextBtn");

function updateButtons() {
    if (index === 0) {
        prev.classList.add("disabled");
    } else {
        prev.classList.remove("disabled");
    }

    if (index === images.length - 1) {
        next.classList.add("disabled");
    } else {
        next.classList.remove("disabled");
    }
}

function updateImage() {
    img.src = images[index].url;
    title.textContent = images[index].title;
    scale = 1;
    img.style.transform = "scale(1)";
    updateButtons();
}

next.addEventListener("click", () => {
    if (index < images.length - 1) {
        index++;
        updateImage();
    }
});


prev.addEventListener("click", () => {
    if (index > 0) {
        index--;
        updateImage();
    }
});


document.getElementById("zoomIn").addEventListener("click", () => {
    scale += 0.2;
    img.style.transform = `scale(${scale})`;
});


document.getElementById("zoomOut").addEventListener("click", () => {
    if (scale > 1) scale -= 0.2;
    img.style.transform = `scale(${scale})`;
});

updateButtons();


const elevationSection = document.querySelector('.website-elevation');
const elevationItems = elevationSection.querySelectorAll('.elevation-title, .image-wrapper');

const observer4 = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if (entry.isIntersecting){
            elevationItems.forEach(el => el.classList.add('elevation-visible'));
        }
    });
}, { threshold: 0.2 });

observer4.observe(elevationSection);
//===ELEVATION SECTION ENDS ===//



//===HOUSING SECTION START ===//

const animateElements = document.querySelectorAll('.animate-up');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active'); // add active class when in view
            observer.unobserve(entry.target); // stop observing once animated
        }
    });
}, { threshold: 0.1 }); // trigger when 10% is visible

animateElements.forEach(el => observer.observe(el));

//===HOUSING SECTION ENDS ===//


//===VISIT SECTION START ===//

document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target); // Animate once
            }
        });
    }, { threshold: 0.2 });

    // Observe the Visit section
    const visitSection = document.querySelector(".website-visit");
    if(visitSection) observer.observe(visitSection);
});

//===VISIT SECTION END ===//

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