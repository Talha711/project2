function toggleMenu() {
      let menu = document.getElementById("sideMenu");
      menu.classList.toggle("active");
    }

   const openBtn = document.getElementById("openMenu");
const closeBtn = document.getElementById("closeMenu");
const sidebar = document.getElementById("sideMenu");
const menuList = document.querySelector(".sidebar-content");


openBtn.onclick = () => {
  sidebar.classList.add("active");
  openBtn.classList.add("hide");

  setTimeout(() => {
    menuList.classList.add("show");

    items.forEach((li, i) => {
      li.style.animationDelay = `${i * 0.5}s`;
    });

  }, 450);
};
openBtn.onclick = () => {
  sidebar.classList.add("active");
  openBtn.classList.add("hide");

  setTimeout(() => {
    menuList.classList.add("show");
    items.forEach((li, i) => {
      li.style.animationDelay = `${i * 0.5}s`;
    });

  }, 450);
};
closeBtn.onclick = () => {
  sidebar.classList.remove("active");
  openBtn.classList.remove("hide");
  menuList.classList.remove("show");

  items.forEach(li => {
    li.style.animationDelay = ".3s";
  });
};

const elements = document.querySelectorAll('.fade-up');

function showOnScroll() {
  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', showOnScroll);
showOnScroll();

const items = document.querySelectorAll('.fade-up');

function scrollAnimation() {
    items.forEach(el => {
        const pos = el.getBoundingClientRect().top;
        if (pos < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
}  '/mnt/data/337f0626-085d-4647-868a-c29a4230b4bb.png',


window.addEventListener('scroll', scrollAnimation);
scrollAnimation();


function revealOnScroll(element, delay = 0) {
const observer = new IntersectionObserver((entries) => {
entries.forEach((entry) => {
if (entry.isIntersecting) {
setTimeout(() => {
entry.target.classList.add("show");
}, delay);
}
});
});
observer.observe(element);
}


revealOnScroll(document.getElementById("pinkTitle"), 100);
revealOnScroll(document.getElementById("mainHeading"), 400);
revealOnScroll(document.getElementById("para"), 700);


revealOnScroll(document.getElementById("box1"), 900);
revealOnScroll(document.getElementById("box2"), 1100);
revealOnScroll(document.getElementById("box3"), 1300);


revealOnScroll(document.getElementById("box4"), 900);
revealOnScroll(document.getElementById("box5"), 1100);
revealOnScroll(document.getElementById("box6"), 1300);
document.addEventListener('DOMContentLoaded', function(){
    const kicker = document.querySelector('.kicker');
    const hero = document.querySelector('.hero');
    const tiles = Array.from(document.querySelectorAll('.tile'));

    // IntersectionObserver for intro block (first animate kicker then hero then gallery)
    const introObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(e=>{
        if(e.isIntersecting){
          kicker.style.transition = 'transform .7s ease, opacity .7s';
          kicker.style.transform = 'translateY(0)';
          kicker.style.opacity = '1';

          setTimeout(()=> {
            hero.style.transition = 'transform .8s cubic-bezier(.2,.9,.3,1), opacity .8s';
            hero.style.transform = 'translateY(0)';
            hero.style.opacity = '1';
          }, 180);

          // after heading, trigger gallery tiles with stagger
          setTimeout(()=> {
            tiles.forEach((t,i)=>{
              t.classList.add('delay-'+(i+1));
              t.classList.add('inview');
            });
            obs.disconnect();
          }, 640);
        }
      });
    }, {threshold:0.1});

    introObserver.observe(document.querySelector('.intro'));

    // But also use intersection observer on gallery so animation triggers only when scrolled into view
    const gallery = document.getElementById('gallery');
    // gallery reveal (ONLY once)
const galleryObserver = new IntersectionObserver((entries, obs)=>{
  entries.forEach(ent=>{
    if(ent.isIntersecting){

      tiles.forEach((t, i) => {
        setTimeout(()=> t.classList.add('inview'), 130 * i);
      });

      obs.disconnect();
    }
  });
}, {threshold:0.9});
galleryObserver.observe(gallery);
  });

  // ===== Lightbox =====
  (function(){
    const tiles = document.querySelectorAll('.tile');
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lbImg');
    const lbClose = document.getElementById('lbClose');
    const lbPrev = document.getElementById('lbPrev');
    const lbNext = document.getElementById('lbNext');

    // collect image srcs (in order)
    const imgs = Array.from(tiles).map(t => t.querySelector('img').src);
    let current = 0;

    function open(idx){
      current = idx;
      lbImg.src = imgs[current];
      lb.classList.add('open');
      lb.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    }
    function close(){
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden','true');
      document.body.style.overflow = '';
    }
    function prev(){
      current = (current - 1 + imgs.length) % imgs.length;
      lbImg.src = imgs[current];
    }
    function next(){
      current = (current + 1) % imgs.length;
      lbImg.src = imgs[current];
    }

    tiles.forEach((t, idx) => {
      t.addEventListener('click', (e) => {
        // if user clicks anywhere in tile, open lightbox for that image
        open(idx);
      });
      // also enable warm keyboard focus
      t.tabIndex = 0;
      t.addEventListener('keydown', (ev) => {
        if(ev.key === 'Enter') open(idx);
      });
    });

    lbClose.addEventListener('click', close);
    lbPrev.addEventListener('click', prev);
    lbNext.addEventListener('click', next);

    // close on background click (but not if clicking the image itself)
    lb.addEventListener('click', (e) => {
      if(e.target === lb) close();
    });

    document.addEventListener('keydown', (e)=>{
      if(lb.classList.contains('open')){
        if(e.key === 'Escape') close();
        if(e.key === 'ArrowLeft') prev();
        if(e.key === 'ArrowRight') next();
      }
    });
  })();
   let track = document.querySelector('.slider-track');
    let dots = document.querySelectorAll('.dot');

    function moveTo(index) {
        track.style.transform = `translateX(-${index * 33}%)`;
        dots.forEach(d => d.classList.remove('active'));
        dots[index].classList.add('active');
    }

    /* SCROLL ANIMATION */
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll(".testimonial").forEach(el => {
        observer.observe(el);
    });
    const elements1 = document.querySelectorAll(".t-heading");

    const observer1 = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    elements1.forEach(el => observer1.observe(el));

     function animateCounter(counter) {
    const target = +counter.getAttribute("data-target");
    const speed = 50;

    let count = 0;

    const updateCount = () => {
      if (count < target) {
        count += Math.ceil(target / 100);
        counter.innerText = count;
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target;
      }
    };

    updateCount();
  }

  // OBSERVER FOR SCROLL ANIMATION
  const section = document.querySelector(".reveal");
  const counters = document.querySelectorAll(".counter");

  const observer2 = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        section.classList.add("show");
        counters.forEach((counter) => animateCounter(counter));
      }
    },
    { threshold: 0.4 }
  );

  observer2.observe(section);
  const elements3 = document.querySelectorAll(".reveal");

  const observer3 = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.3 });

  elements3.forEach(el => observer3.observe(el));


  document.getElementById("scrollDownBtn").addEventListener("click", (e) => {
  e.preventDefault(); // anchor ka default action rokne ke liye

  window.scrollBy({
    top: window.innerHeight,  // viewport jitna scroll
    left: 0,
    behavior: "smooth"
  });
});
// Fade-up animation on scroll
const fadeElements = document.querySelectorAll('.fade-up');

const observer4 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

fadeElements.forEach(el => observer4.observe(el));


window.addEventListener("load", function() {

    const preloader = document.getElementById("preloader");
    const loadingLine = document.getElementById("loading-line");

    // Fade out preloader
    setTimeout(() => {
        preloader.style.opacity = "0";
        preloader.style.transition = "0.8s";

        // Remove preloader fully
        setTimeout(() => {
            preloader.style.display = "none";
        }, 600);

        // Fade out top loading line
        loadingLine.style.opacity = "0";
        loadingLine.style.transition = "0.8s";

        // Remove loading line fully
        setTimeout(() => {
            loadingLine.style.display = "none";
        }, 800);

    }, 800);  // delay same colorlib animation ke jaisa
});
