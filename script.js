/* ============================================
   NOOK AND HAVEN - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Navbar scroll behavior ---
  const nav = document.querySelector('.nav');
  const darkSections = document.querySelectorAll('.hero, .cta-video-section');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (darkSections.length) {
        const navBottom = window.scrollY + nav.offsetHeight;
        let overDark = false;
        darkSections.forEach(section => {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;
          if (navBottom > sectionTop && window.scrollY < sectionBottom) {
            overDark = true;
          }
        });
        nav.classList.toggle('scrolled', !overDark);
      } else {
        nav.classList.toggle('scrolled', window.scrollY > 50);
      }
    });
  }

  // --- Hero carousel rotation ---
  const carouselItems = document.querySelectorAll('.hero__carousel-item');
  if (carouselItems.length > 1) {
    let current = 0;
    setInterval(() => {
      carouselItems[current].classList.remove('active');
      current = (current + 1) % carouselItems.length;
      carouselItems[current].classList.add('active');
    }, 3000);
  }

  // --- Mobile menu toggle ---
  const toggle = document.querySelector('.nav__toggle');
  const links = document.querySelector('.nav__links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      const spans = toggle.querySelectorAll('span');
      if (links.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    // Close menu when clicking a link
    links.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.querySelectorAll('span').forEach(s => {
          s.style.transform = '';
          s.style.opacity = '';
        });
      });
    });
  }

  // --- Active nav link ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // --- Filter chips toggle ---
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
    });
  });

  // --- Save / heart button toggle ---
  document.querySelectorAll('.listing-card__save').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      btn.classList.toggle('saved');
    });
  });

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Scroll reveal animation ---
  const revealElements = document.querySelectorAll('.pathway-card, .collection-card, .testimonial-card, .listing-card, .retreat-card, .differentiator, .why-card');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = `opacity 0.6s ease ${i % 3 * 0.15}s, transform 0.6s ease ${i % 3 * 0.15}s`;
      observer.observe(el);
    });
  }

  // --- Contact form handling ---
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      // Simulate sending
      setTimeout(() => {
        btn.textContent = 'Sent! We\'ll be in touch.';
        btn.style.background = 'var(--color-sage)';
        contactForm.reset();
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.disabled = false;
        }, 3000);
      }, 1500);
    });
  }

  // --- Newsletter form ---
  document.querySelectorAll('.newsletter').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const btn = form.querySelector('button');
      if (input.value) {
        btn.textContent = 'Subscribed!';
        input.value = '';
        setTimeout(() => { btn.textContent = 'Join'; }, 3000);
      }
    });
  });

});

// Property highlights and the complete amenity dialog share the same artwork.
(() => {
  const amenities = document.querySelector('#amenities');
  if (!amenities) return;
  const paths = {
    "tub": "M2 12h20l-2 7H4zM6 19v2m12-2v2M7 9c3-3-3-3 0-6m5 6c3-3-3-3 0-6m5 6c3-3-3-3 0-6",
    "pool": "M5 14V5a2 2 0 0 1 4 0m4 9V5a2 2 0 0 1 4 0M5 8h8m-8 4h8M2 16q2 2 5 0t5 0t5 0t5 0M2 20q2 2 5 0t5 0t5 0t5 0",
    "game": "M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M14 10a2 2 0 1 1-4 0a2 2 0 1 1 4 0m0 4a2 2 0 1 1-4 0a2 2 0 1 1 4 0",
    "court": "M2 5h20v14H2zM12 5v14M2 8h20M2 16h20M6 8v8M18 8v8M6 12h12",
    "pan": "M4 10h16v7q0 3-3 3H7q-3 0-3-3zM2 13h2m16 0h2M3 7h18m-11 0V4h4v3",
    "grill": "M3 10h18a9 7 0 0 1-18 0M9 17l-3 5m9-5 3 5M8 20h8M8 7q-2-2 0-4m4 4q-2-2 0-4m4 4q-2-2 0-4",
    "deck": "M2 10h20M4 10v10h16V10M8 10v10m4-10v10m4-10v10M3 7l9-5 9 5",
    "fire": "M12 22C2 22 3 12 7 8l2 4q4-5 2-10c11 7 12 20 1 20zM9 21q-1-4 3-7 4 4 3 7",
    "ski": "M6 21V5l2-3 2 3v16zM14 21V5l2-3 2 3v16zM6 13h4m4 0h4",
    "wifi": "M2 8q10-9 20 0M5 12q7-6 14 0M8 16q4-4 8 0M12 20h.1",
    "heat": "M6 16C12 10 0 10 6 4m6 12C18 10 6 10 12 4m6 12c6-6-6-6 0-12M3 20h18",
    "tree": "M12 2l7 9h-3l5 6H3l5-6H5zM12 17v5",
    "chair": "M6 13V4h12v9M4 13h16v3H4zM6 16v5m12-5v5",
    "hammock": "M2 5l3 16M22 5l-3 16M3 9q9 7 18 0Q12 27 3 9z",
    "table": "M2 8h20v4H2zM5 12v8m14-8v8",
    "sun": "M2 12a10 9 0 0 1 20 0zM12 12v9M8 21h8M7 12q5-18 10 0",
    "swing": "M2 21L8 3h8l6 18M10 3v12m4-12v12M8 15h8v2H8z",
    "mountain": "M2 18L10 4l5 9 3-5 4 10zM7 10l3 2 3-2M3 21h18",
    "tv": "M2 4h20v14H2zM8 21h8m-4-3v3",
    "piano": "M2 5h20v14H2zM7 5v14m5-14v14m5-14v14M6 5v8h2V5m8 0v8h2V5",
    "gym": "M4 7h4v10H4zM16 7h4v10h-4zM8 12h8M2 10v4m20-4v4",
    "paddle": "M3 21l6-6C1 6 15-2 20 6c5 8-5 14-9 11l-6 5zM8 9l8 8M6 5a2 2 0 1 1-4 0a2 2 0 1 1 4 0",
    "target": "M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0M12 12h.1",
    "book": "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
    "bed": "M3 20V7h18v13M3 17h18M3 13h18M7 13V10h10v3",
    "dice": "M4 4h16v16H4zM8 8h.2m4 4h.2m4 4h.2",
    "fridge": "M5 3h14v18H5zM5 10h14M8 6v1m0 6v3",
    "microwave": "M2 5h20v14H2zM5 8h10v8H5zM18 9v1m0 4v1",
    "fork": "M4 3v6q3 4 6 0V3M7 3v18M19 21V3q-5 3-5 11h5",
    "snow": "M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4m12 14-1-4 4-1M3 14l4 1-1 4m12-14-1 4 4 1",
    "oven": "M4 3h16v18H4zM4 8h16M7 12h10v6H7zM8 5.5h.1m4 0h.1",
    "stove": "M3 4h18v16H3zM13 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0M18 9h.1m0 6h.1",
    "kettle": "M6 9h12l2 11H4zM8 9V7a4 4 0 0 1 8 0v2M6 12L2 10l3 7",
    "coffee": "M3 9h14v6q0 5-5 5H8q-5 0-5-5zM17 10h2a3 3 0 0 1 0 6h-2M6 3v3m4-3v3m4-3v3",
    "wine": "M6 3h12v6a6 6 0 0 1-12 0zM6 8h12M12 15v6m-4 0h8",
    "bread": "M5 20V11C-2 6 7 2 12 4c5-2 14 2 7 7v9z",
    "tray": "M2 6h20v12H2zM5 9h14v6H5z",
    "blend": "M6 3h12l-2 12H8zM8 15l-2 6h12l-2-6M7 8h4",
    "rice": "M3 11h18q-1 9-9 9t-9-9zM5 11q7-11 14 0M8 21h8",
    "washer": "M4 2h16v20H4zM4 7h16M7 5h1M17 14a5 5 0 1 1-10 0a5 5 0 1 1 10 0M7 14q2-2 5 0t5 0",
    "towel": "M2 6h20M5 4h14v17H5zM5 17h14",
    "hanger": "M10 6a2 2 0 1 1 2 2v3L2 18h20l-10-7",
    "shade": "M4 3h16v18H4zM4 7h16M4 11h16M4 15h16",
    "iron": "M3 18Q5 10 20 10l1 8zM20 10l-1-5H9",
    "rack": "M3 9h18M5 9l14 12M19 9L5 21M2 5l3 4m17-4-3 4",
    "closet": "M4 3h16v18H4zM12 3v18M9 11v2m6-2v2",
    "bath": "M2 12h20l-2 7H4zM5 12V5q2-4 5 0M6 19v2m12-2v2",
    "hair": "M4 8a5 5 0 0 1 6-5l11 2v6l-11 2a5 5 0 0 1-6-5zM7 13l2 8h4l-2-8",
    "soap": "M7 9h10v12H7zM10 9V6h4v3M12 6V3h6M9 15h6",
    "fan": "M12 12C1 6 16-5 12 12c6-11 17 4 0 0 11 6-4 17 0 0-6 11-17-4 0 0",
    "wire": "M5 3h14v18H5zM9 8v3m6-3v3m-4 5h2",
    "desk": "M2 14h20M4 14v7m16-7v7M6 4h12v7H6zM12 11v3",
    "door": "M3 21h18M6 21V3h12v18M14 12h.5",
    "park": "M3 3h18v18H3zM9 17V7h4a3 3 0 0 1 0 6H9",
    "house": "M2 11l10-8 10 8M5 9v12h14V9M10 21v-7h4v7",
    "paw": "M5 17q7-14 14 0 1 5-7 3-8 2-7-3M4 9v1M9 5v1m6-1v1m5 3v1",
    "camera": "M3 6h12v12H3zM15 10l6-3v10l-6-3",
    "alarm": "M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 7v6m0 4h.1",
    "ext": "M9 9h9v12H9zM13 9V4l6-1M9 3l9 3M13 6q-9 0-9 10",
    "aid": "M3 6h18v15H3zM9 6V3h6v3M12 10v7m-3.5-3.5h7",
    "beach": "M2 14q2 2 5 0t5 0t5 0t5 0M2 19q2 2 5 0t5 0t5 0t5 0M7 11a5 5 0 0 1 10 0M12 2v1M4 5l1 1m14 0 1-1",
    "kayak": "M3 21Q3 6 21 3 18 21 3 21zM4 4l16 16M3 6l3-3 2 4-1 1zM16 17l1-1 4 2-3 3z",
    "ev": "M8 3v5m8-5v5M5 8h14v4a7 7 0 0 1-14 0zM12 19v3M13 10l-3 3h4l-3 3",
    "shower": "M4 21V6q0-6 8-2l1 2M9 11q6-11 12 0zM12 15v1m6-1v1m-3 3v1",
    "crib": "M3 6v12h18V6M3 9h18M8 9v9m4-9v9m4-9v9M5 18v3m14-3v3",
    "boat": "M2 13l10-4 10 4-4 7H6zM6 11V6h12v5M12 6V3m0 6v10",
    "calendar": "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M8 15l3 3 5-5",
    "lock": "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3",
    "console": "M4 9q1-5 8-3 7-2 8 3l2 9q-2 4-7-2H9q-5 6-7 2zM6 11h4M8 9v4m7-3h.1m2 2h.1",
    "bag": "M5 7h14v13H5zM9 7V3h6v4M9 11v5m6-5v5M7 20v2m10-2v2"
  };
  const labels = {
    "Private hot tub and sauna": "tub",
    "Private hot tub, open 24 hours year-round": "tub",
    "Private hot tub": "tub",
    "Seasonal community pool": "pool",
    "Seasonal outdoor pool, Memorial Day to Labor Day": "pool",
    "Heated swim spa": "pool",
    "Pool table, ping-pong and Skee-Ball": "game",
    "Pool table": "game",
    "Private recreation center": "game",
    "Community sports courts": "court",
    "Pickleball, tennis and basketball courts, closed in winter": "court",
    "Pickleball and basketball": "court",
    "Full kitchen and dining area": "pan",
    "Full kitchen": "pan",
    "Pots, pans, oil, salt and pepper": "pan",
    "Kitchen": "pan",
    "Cooking basics": "pan",
    "Pots and pans, oil, salt and pepper": "pan",
    "Two kitchens": "pan",
    "Grill and outdoor dining": "grill",
    "BBQ grill": "grill",
    "Pergola and grill": "grill",
    "Outdoor kitchen": "grill",
    "Three levels of outdoor space": "deck",
    "Screened veranda": "deck",
    "Private patio or balcony": "deck",
    "Patio or balcony": "deck",
    "Indoor fireplace": "fire",
    "Fire pit": "fire",
    "Indoor fireplace: electric": "fire",
    "Ski storage and laundry": "ski",
    "Ski storage": "ski",
    "Loft workspace and Wi-Fi": "wifi",
    "Wi-Fi": "wifi",
    "Wifi": "wifi",
    "Private sauna": "heat",
    "Hot water": "heat",
    "Heating": "heat",
    "Central heating": "heat",
    "Private backyard": "tree",
    "Garden view": "tree",
    "Private backyard – Not fully fenced": "tree",
    "Backyard": "tree",
    "Outdoor furniture": "chair",
    "High chair": "chair",
    "Hammock": "hammock",
    "Outdoor dining": "table",
    "Dining table": "table",
    "Outdoor dining area": "table",
    "Sun loungers": "sun",
    "Beach essentials": "sun",
    "Beach gear such as towels, chairs, and an umbrella": "sun",
    "Playground and swings": "swing",
    "Nearby walking and hiking trails": "mountain",
    "Lake view": "mountain",
    "TV": "tv",
    "55 inch HDTV with Roku": "tv",
    "Piano": "piano",
    "Exercise equipment": "gym",
    "Exercise equipment: free weights, yoga mat": "gym",
    "Gym in building": "gym",
    "Gym": "gym",
    "Ping-pong table": "paddle",
    "Ping pong table": "paddle",
    "Skee-Ball": "target",
    "Books": "book",
    "Books and reading material": "book",
    "Children’s books and toys": "book",
    "Themed rooms": "bed",
    "Bed linens": "bed",
    "Extra pillows and blankets": "bed",
    "Cotton linens": "bed",
    "Board games": "dice",
    "Refrigerator": "fridge",
    "Mini fridge": "fridge",
    "Microwave": "microwave",
    "Dishes, glasses and cutlery": "fork",
    "Grilling utensils and fuel": "fork",
    "Dishes and silverware": "fork",
    "Plates, bowls, cups, cutlery, and other utensils": "fork",
    "Barbecue utensils": "fork",
    "Fuel and utensils used for grilling food": "fork",
    "Freezer": "snow",
    "Air conditioning": "snow",
    "Central air conditioning": "snow",
    "Dishwasher": "oven",
    "Oven": "oven",
    "Stainless steel oven": "oven",
    "Stove": "stove",
    "Stainless steel gas stove": "stove",
    "Gas stove": "stove",
    "Kettle": "kettle",
    "Hot water kettle": "kettle",
    "Coffee maker": "coffee",
    "Coffee": "coffee",
    "Coffee maker: french press, Keurig coffee machine": "coffee",
    "Wine glasses": "wine",
    "Toaster": "bread",
    "Bread maker": "bread",
    "Baking sheet": "tray",
    "Blender": "blend",
    "Rice cooker": "rice",
    "Rice maker": "rice",
    "Washer": "washer",
    "Dryer": "washer",
    "Free washer – In unit": "washer",
    "Free dryer – In unit": "washer",
    "Towels, soap and toilet paper": "towel",
    "Essentials": "towel",
    "Towels, bed sheets, soap, and toilet paper": "towel",
    "Hangers": "hanger",
    "Room-darkening shades": "shade",
    "Mosquito net": "shade",
    "Iron": "iron",
    "Drying rack": "rack",
    "Drying rack for clothing": "rack",
    "Clothing storage": "closet",
    "Clothing storage: closet": "closet",
    "Clothing storage: closet and dresser": "closet",
    "Bathtub": "bath",
    "Bidet": "bath",
    "Hair dryer": "hair",
    "Cleaning products": "soap",
    "Shampoo": "soap",
    "Conditioner": "soap",
    "Body soap": "soap",
    "Shower gel": "soap",
    "Ceiling fan": "fan",
    "Portable fans": "fan",
    "Ethernet connection": "wire",
    "Outlet covers": "wire",
    "Dedicated loft workspace": "desk",
    "Dedicated workspace": "desk",
    "Private entrance": "door",
    "Single level home": "door",
    "Free parking on site": "park",
    "Free overflow parking": "park",
    "Free driveway parking on premises": "park",
    "Free parking on premises": "park",
    "Free street parking": "park",
    "Access to community resort facilities": "house",
    "Pets welcome with approval and applicable fees": "paw",
    "Pets allowed": "paw",
    "Four exterior cameras, two in front and two in back": "camera",
    "Exterior security cameras on property": "camera",
    "Smoke alarm": "alarm",
    "Carbon monoxide alarm": "alarm",
    "Fire extinguisher": "ext",
    "First aid kit": "aid",
    "Shared beach and dock": "beach",
    "Shared beach, dock and trails": "beach",
    "Lakefront access": "beach",
    "Lake access about a seven-minute walk away": "beach",
    "Kayaks": "kayak",
    "Kayak": "kayak",
    "EV charging": "ev",
    "EV charger": "ev",
    "EV charger - level 2": "ev",
    "Outdoor shower": "shower",
    "Pack ’n play/Travel crib": "crib",
    "Pack ’n play/Travel crib - always at the listing": "crib",
    "Boat slip": "boat",
    "Long term stays allowed": "calendar",
    "Self check-in": "lock",
    "Keypad": "lock",
    "Smart lock": "lock",
    "Game console": "console",
    "Luggage dropoff allowed": "bag"
  };
  const css = document.createElement('style');
  css.textContent = `
    #amenities li.with-icon { display: flex; align-items: flex-start; gap: 10px; }
    #amenities li.with-icon::before { content: none; }
    #amenities .amenity-icon { flex: 0 0 22px; color: #637658; margin-top: max(0px, .5lh - 11px); }
  `;
  document.head.append(css);
  amenities.querySelectorAll('li').forEach(item => {
    const label = item.textContent.trim().replace(/\\s+/g, ' ');
    const path = paths[labels[label]];
    if (!path) return;
    item.insertAdjacentHTML('afterbegin', `<svg class="amenity-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`);
    item.classList.add('with-icon');
  });
})();
