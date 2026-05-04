// HEADER SECTION START //
const header = document.querySelector('.website-header');
const headerElements = header.querySelectorAll('h1, ul.breadcrumb');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                headerElements.forEach(el => el.classList.add('visible'));
            } else {
                headerElements.forEach(el => el.classList.remove('visible'));
            }
        });
    }, { threshold: 0.1 });

    observer.observe(header);
}

// HEADER SECTION END //

// BLOG SECTION START //

document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('active'); // start animation
                observer.unobserve(entry.target); // only animate once
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.blog-card').forEach(card => {
        observer.observe(card);
    });
});

// BLOG SECTION END //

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