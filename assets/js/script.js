  document.querySelectorAll('.client-img').forEach(img => {
    img.addEventListener('click', () => {
      const src = img.getAttribute('data-img-src');
      document.getElementById('modalImage').src = src;
    });
  });



  gsap.registerPlugin(ScrollTrigger);

  // Navbar animation (still only once)
  gsap.from(".navbar", {
    duration: 1,
    y: -100,
    opacity: 0,
    ease: "power4.out"
  });

  // About section image
  gsap.from("#about img", {
    scrollTrigger: {
      trigger: "#about img",
      start: "top 80%",
      toggleActions: "play reverse play reverse", // repeat on scroll
      markers: false
    },
    x: 100,
    opacity: 0,
    duration: 1
  });

  // Gallery images animation
//   gsap.utils.toArray("#gallery .carousel-item img").forEach(img => {
//     gsap.from(img, {
//       scrollTrigger: {
//         trigger: img,
//         start: "top 90%",
//         toggleActions: "play reverse play reverse",
//         markers: false
//       },
//       scale: 0.7,
//       opacity: 10,
//       duration: 0.8
//     });
//   });

  // Clients logos
  gsap.utils.toArray("#clients .client-img").forEach((img, i) => {
    gsap.from(img, {
      scrollTrigger: {
        trigger: img,
        start: "top 85%",
        toggleActions: "play reverse play reverse",
        markers: false
      },
      scale: 0.5,
      opacity: 0,
      duration: 0.8,
      delay: i * 0.05
    });
  });

  // Contact section
  gsap.from("#contact", {
    scrollTrigger: {
      trigger: "#contact",
      start: "top 90%",
      toggleActions: "play reverse play reverse",
      markers: false
    },
    y: 100,
    opacity: 0,
    duration: 1.2,
    ease: "power2.out"
  });


  // slider 
    const swiper = new Swiper(".mySwiper", {
    loop: true,
    spaceBetween: 16,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 5,
      }
    }
  });