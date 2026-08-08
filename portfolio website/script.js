/* -------------------------------------------------------------------
   JUHI GUPTA - PORTFOLIO INTERACTIVE SCRIPT
------------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (hamburgerBtn && mobileNav) {
    hamburgerBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      const icon = hamburgerBtn.querySelector('i');
      if (icon) {
        if (mobileNav.classList.contains('open')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-xmark');
        } else {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        const icon = hamburgerBtn.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // 2. Navbar Background Transition on Scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 3. Active Nav Link Scroll Spy
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // 4. Hero Section Canvas Animation (AI / Data Node Network)
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    window.addEventListener('resize', () => {
      if (canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = canvas.parentElement.clientHeight;
      }
    });

    const numParticles = 38;
    const particles = [];

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        radius: Math.random() * 2.5 + 1.5,
        color: Math.random() > 0.4 ? '#00e5ff' : '#0e5e68'
      });
    }

    function animateCanvas() {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 229, 255, ${0.25 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw and update particles
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      });

      requestAnimationFrame(animateCanvas);
    }

    animateCanvas();
  }

  // 5. Project Filtering Logic
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card-wrapper');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category').split(' ');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  // 6. Interactive Modals for Project Details
  const modalOverlay = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body-content');
  const modalClose = document.getElementById('modal-close-btn');

  const projectData = {
    'expense-tracker': {
      title: 'Expense Tracker',
      category: 'Web Development / Python',
      tech: ['Python', 'FastAPI', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      description: 'Built a responsive expense tracking web application using Python and MySQL, enabling users to securely record, categorize, update, and analyze income and expenses through an interactive dashboard.',
      features: [
        'Secure Income & Expense Categorization',
        'Interactive Analytics Dashboard with real-time totals',
        'FastAPI REST Endpoints for CRUD operations',
        'MySQL Database Persistence for transaction history',
        'Responsive Bootstrap & CSS Custom UI Interface'
      ],
      interactiveType: 'expense'
    },
    'salary-prediction': {
      title: 'AI-Powered Employee Salary Prediction System',
      category: 'AI/ML / Data Science',
      tech: ['Python', 'FastAPI', 'Scikit-learn', 'Pandas', 'SQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Machine Learning'],
      description: 'Built a full-stack AI-powered salary prediction web application using Python and Machine Learning.',
      features: [
        'Data Preprocessing & Feature Engineering pipelines',
        'Regression Model Training using Scikit-learn',
        'FastAPI REST Endpoints for model inference',
        'Salary Prediction History & Analytics Dashboard',
        'Interactive Salary Estimation Interface'
      ],
      interactiveType: 'salary'
    },
    'face-attendance': {
      title: 'Face Recognition Attendance System',
      category: 'AI/ML',
      tech: ['Python', 'TensorFlow'],
      description: 'Developed a face recognition-based attendance system to automatically detect and recognize faces for marking attendance, reducing manual effort and improving accuracy.',
      features: [
        'Automated Face Detection and Extraction',
        'Deep Learning Feature Embedding with TensorFlow',
        'Instant Attendance Marking & Timestamp Logging',
        'High Accuracy Recognition & Noise Reduction'
      ],
      interactiveType: 'face'
    }
  };

  document.querySelectorAll('.view-project-details').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projKey = btn.getAttribute('data-project');
      const data = projectData[projKey];

      if (data && modalOverlay && modalBody) {
        let interactiveHTML = '';
        if (data.interactiveType === 'expense') {
          interactiveHTML = `
            <div style="background:rgba(7,10,15,0.8); padding:1.25rem; border-radius:12px; border:1px solid rgba(0,229,255,0.2); margin:1.25rem 0;">
              <h4 style="color:#00e5ff; margin-bottom:0.75rem;"><i class="fa-solid fa-calculator"></i> Interactive Demo Preview</h4>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; margin-bottom:1rem;">
                <div>
                  <label style="font-size:0.8rem; color:#9ca3af;">Monthly Income ($)</label>
                  <input type="number" id="demo-inc" value="4500" style="width:100%; padding:0.5rem; background:#0d131f; border:1px solid #0e5e68; color:#fff; border-radius:6px;">
                </div>
                <div>
                  <label style="font-size:0.8rem; color:#9ca3af;">Monthly Expenses ($)</label>
                  <input type="number" id="demo-exp" value="1850" style="width:100%; padding:0.5rem; background:#0d131f; border:1px solid #0e5e68; color:#fff; border-radius:6px;">
                </div>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; background:#0d131f; padding:0.75rem; border-radius:6px;">
                <span style="font-size:0.9rem; color:#9ca3af;">Net Savings:</span>
                <span id="demo-sav" style="font-family:'Fira Code'; font-size:1.2rem; font-weight:700; color:#34d399;">$2650.00</span>
              </div>
            </div>
          `;
        } else if (data.interactiveType === 'salary') {
          interactiveHTML = `
            <div style="background:rgba(7,10,15,0.8); padding:1.25rem; border-radius:12px; border:1px solid rgba(0,229,255,0.2); margin:1.25rem 0;">
              <h4 style="color:#00e5ff; margin-bottom:0.75rem;"><i class="fa-solid fa-sliders"></i> Salary Predictor Model Simulator</h4>
              <div style="margin-bottom:0.75rem;">
                <label style="font-size:0.85rem; color:#9ca3af;">Years of Experience: <strong id="exp-val" style="color:#00e5ff;">3.5 Years</strong></label>
                <input type="range" id="exp-slider" min="0" max="15" step="0.5" value="3.5" style="width:100%; accent-color:#00e5ff;">
              </div>
              <div style="background:#0d131f; padding:0.85rem; border-radius:6px; text-align:center;">
                <div style="font-size:0.8rem; color:#9ca3af;">Estimated ML Salary Prediction</div>
                <div id="pred-salary-res" style="font-family:'Fira Code'; font-size:1.5rem; font-weight:800; color:#00e5ff;">$72,500 / year</div>
              </div>
            </div>
          `;
        } else if (data.interactiveType === 'face') {
          interactiveHTML = `
            <div style="background:rgba(7,10,15,0.8); padding:1.25rem; border-radius:12px; border:1px solid rgba(0,229,255,0.2); margin:1.25rem 0; text-align:center;">
              <h4 style="color:#00e5ff; margin-bottom:0.75rem;"><i class="fa-solid fa-camera"></i> Face Recognition Detector Visual</h4>
              <div style="display:inline-block; padding:1.5rem 2.5rem; background:#0d131f; border:2px dashed #00e5ff; border-radius:12px; position:relative;">
                <i class="fa-solid fa-user-gear" style="font-size:3rem; color:#00e5ff;"></i>
                <div style="margin-top:0.75rem; font-family:'Fira Code'; font-size:0.85rem; color:#34d399;">STATUS: FACE DETECTED (CONFIDENCE: 98.6%)</div>
              </div>
            </div>
          `;
        }

        modalBody.innerHTML = `
          <h3 style="font-size:1.6rem; color:#fff; margin-bottom:0.5rem;">${data.title}</h3>
          <p style="font-family:'Fira Code'; font-size:0.85rem; color:#00e5ff; margin-bottom:1rem;">${data.category}</p>
          <p style="color:#9ca3af; font-size:0.95rem; line-height:1.6; margin-bottom:1rem;">${data.description}</p>
          
          <h4 style="font-size:1rem; color:#fff; margin-bottom:0.5rem;">Key Technical Features:</h4>
          <ul style="list-style:none; padding:0; margin-bottom:1rem;">
            ${data.features.map(f => `<li style="padding-left:1.2rem; position:relative; margin-bottom:0.4rem; color:#d1d5db; font-size:0.9rem;"><span style="position:absolute; left:0; color:#00e5ff;">▹</span> ${f}</li>`).join('')}
          </ul>

          ${interactiveHTML}

          <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:1.25rem;">
            ${data.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
        `;

        modalOverlay.classList.add('active');

        // Dynamic Interactive Events inside Modal
        const incInput = document.getElementById('demo-inc');
        const expInput = document.getElementById('demo-exp');
        const savRes = document.getElementById('demo-sav');

        if (incInput && expInput && savRes) {
          const updateCalc = () => {
            const inc = parseFloat(incInput.value) || 0;
            const exp = parseFloat(expInput.value) || 0;
            const net = inc - exp;
            savRes.textContent = `$${net.toFixed(2)}`;
            savRes.style.color = net >= 0 ? '#34d399' : '#f87171';
          };
          incInput.addEventListener('input', updateCalc);
          expInput.addEventListener('input', updateCalc);
        }

        const expSlider = document.getElementById('exp-slider');
        const expVal = document.getElementById('exp-val');
        const predSal = document.getElementById('pred-salary-res');

        if (expSlider && expVal && predSal) {
          expSlider.addEventListener('input', () => {
            const yrs = parseFloat(expSlider.value);
            expVal.textContent = `${yrs} Years`;
            const estimated = Math.round(45000 + yrs * 8000 + (yrs > 5 ? 12000 : 0));
            predSal.textContent = `$${estimated.toLocaleString()} / year`;
          });
        }
      }
    });
  });

  if (modalClose && modalOverlay) {
    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
  }

  // 7. Contact Form Frontend Validation
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please fill out all required fields before submitting.';
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }

      formStatus.className = 'form-status success';
      formStatus.textContent = 'Thank you for reaching out! Your message has been received. (Note: Backend email handler can be configured for live production).';
      contactForm.reset();

      setTimeout(() => {
        formStatus.style.display = 'none';
      }, 7000);
    });
  }

  // 8. Animated counter for "200+ Students Trained"
  const counterEl = document.getElementById('students-counter');
  if (counterEl) {
    let counted = false;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !counted) {
        counted = true;
        let start = 0;
        const target = 200;
        const duration = 1500;
        const stepTime = Math.abs(Math.floor(duration / target));

        const timer = setInterval(() => {
          start += 5;
          counterEl.textContent = `${start}+`;
          if (start >= target) {
            counterEl.textContent = `${target}+`;
            clearInterval(timer);
          }
        }, stepTime * 5);
      }
    }, { threshold: 0.5 });

    observer.observe(counterEl);
  }
});
