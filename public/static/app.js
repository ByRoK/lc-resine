// L&C RÉSINE - JavaScript Principal
// Gestion du menu mobile, animations et interactions

document.addEventListener('DOMContentLoaded', function() {
  
  // =====================================
  // Menu Mobile Toggle
  // =====================================
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      
      // Animation de l'icône hamburger
      const icon = this.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('active')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        } else {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });
    
    // Fermer le menu quand on clique sur un lien
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        if (window.innerWidth <= 767) {
          navMenu.classList.remove('active');
          const icon = menuToggle.querySelector('i');
          if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
          }
        }
      });
    });
    
    // Fermer le menu si on clique en dehors
    document.addEventListener('click', function(e) {
      if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });
  }
  
  // =====================================
  // Header Scroll Effect
  // =====================================
  const header = document.querySelector('header');
  let lastScroll = 0;
  
  if (header) {
    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;
      
      // Ajouter classe "scrolled" quand on scroll
      if (currentScroll > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      
      lastScroll = currentScroll;
    });
  }
  
  // =====================================
  // Smooth Scroll pour les ancres
  // =====================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href !== '#!') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const headerOffset = 80;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
  
  // =====================================
  // Animation au scroll (Intersection Observer)
  // =====================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observer les éléments à animer
  const animatedElements = document.querySelectorAll('.card, .gallery-item, .service-item, .process-step');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
  
  // =====================================
  // Validation formulaire contact
  // =====================================
  const contactForm = document.querySelector('form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Récupérer les valeurs
      const nom = this.querySelector('[name="nom"]')?.value;
      const email = this.querySelector('[name="email"]')?.value;
      const telephone = this.querySelector('[name="telephone"]')?.value;
      const message = this.querySelector('[name="message"]')?.value;
      
      // Validation basique
      let isValid = true;
      let errors = [];
      
      if (!nom || nom.trim().length < 2) {
        errors.push('Veuillez entrer un nom valide');
        isValid = false;
      }
      
      if (!email || !isValidEmail(email)) {
        errors.push('Veuillez entrer une adresse email valide');
        isValid = false;
      }
      
      if (!telephone || telephone.trim().length < 10) {
        errors.push('Veuillez entrer un numéro de téléphone valide');
        isValid = false;
      }
      
      if (!message || message.trim().length < 10) {
        errors.push('Veuillez entrer un message (minimum 10 caractères)');
        isValid = false;
      }
      
      if (isValid) {
        // Afficher message de succès
        showMessage('Merci pour votre message ! Nous vous recontacterons rapidement.', 'success');
        
        // Réinitialiser le formulaire
        this.reset();
        
        // En production, envoyer les données à un backend
        console.log('Formulaire soumis:', { nom, email, telephone, message });
      } else {
        // Afficher les erreurs
        showMessage(errors.join('<br>'), 'error');
      }
    });
  }
  
  // =====================================
  // Fonctions utilitaires
  // =====================================
  
  function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
  
  function showMessage(message, type) {
    // Supprimer le message existant s'il y en a un
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
      existingMessage.remove();
    }
    
    // Créer le nouveau message
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.innerHTML = message;
    
    // Style inline pour le message
    messageDiv.style.cssText = `
      padding: 1rem;
      margin: 1rem 0;
      border-radius: 0.75rem;
      font-weight: 500;
      animation: fadeInUp 0.3s ease;
      ${type === 'success' 
        ? 'background: #d1fae5; color: #065f46; border: 2px solid #10b981;' 
        : 'background: #fee2e2; color: #991b1b; border: 2px solid #ef4444;'}
    `;
    
    // Insérer après le formulaire
    if (contactForm) {
      contactForm.insertAdjacentElement('afterend', messageDiv);
      
      // Supprimer après 5 secondes
      setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
      }, 5000);
      
      // Scroll vers le message
      messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  
  // =====================================
  // Gallery Lightbox (optionnel)
  // =====================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  galleryItems.forEach(item => {
    item.addEventListener('click', function() {
      const img = this.querySelector('img');
      if (img) {
        openLightbox(img.src, img.alt);
      }
    });
  });
  
  function openLightbox(src, alt) {
    // Créer le lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.95);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      cursor: pointer;
      animation: fadeIn 0.3s ease;
    `;
    
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.style.cssText = `
      max-width: 90%;
      max-height: 90%;
      border-radius: 0.75rem;
      box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.3);
      animation: fadeInUp 0.3s ease;
    `;
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.style.cssText = `
      position: absolute;
      top: 20px;
      right: 20px;
      background: white;
      border: none;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      font-size: 1.5rem;
      cursor: pointer;
      color: #1a2847;
      transition: all 0.3s ease;
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
    `;
    
    closeBtn.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.1) rotate(90deg)';
    });
    
    closeBtn.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1) rotate(0deg)';
    });
    
    lightbox.appendChild(img);
    lightbox.appendChild(closeBtn);
    document.body.appendChild(lightbox);
    
    // Empêcher le scroll du body
    document.body.style.overflow = 'hidden';
    
    // Fermer au clic
    lightbox.addEventListener('click', function(e) {
      if (e.target === lightbox || e.target === closeBtn || e.target.parentElement === closeBtn) {
        closeLightbox(lightbox);
      }
    });
    
    // Fermer avec Escape
    document.addEventListener('keydown', function escapeHandler(e) {
      if (e.key === 'Escape') {
        closeLightbox(lightbox);
        document.removeEventListener('keydown', escapeHandler);
      }
    });
  }
  
  function closeLightbox(lightbox) {
    lightbox.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => {
      lightbox.remove();
      document.body.style.overflow = 'auto';
    }, 300);
  }
  
  // =====================================
  // Fix pour iOS WebView (App Google, Facebook, etc.)
  // =====================================
  
  // Détecter si on est dans un WebView
  const isWebView = (function() {
    const ua = navigator.userAgent || navigator.vendor || window.opera;
    // Détecter iOS WebView
    return (/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(ua)) || 
           // Détecter App Google
           (/GSA/.test(ua));
  })();
  
  if (isWebView) {
    console.log('⚠️ WebView détecté - Application des corrections');
    
    // Fix pour le scroll sur iOS WebView
    document.body.style.webkitOverflowScrolling = 'touch';
    
    // Fix pour la hauteur viewport sur iOS
    const setVh = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    
    setVh();
    window.addEventListener('resize', setVh);
    window.addEventListener('orientationchange', setVh);
  }
  
  // =====================================
  // Console log pour debug
  // =====================================
  console.log('🎨 L&C RÉSINE - Site web chargé avec succès');
  console.log('📱 Largeur écran:', window.innerWidth + 'px');
  console.log('💻 Mode:', window.innerWidth >= 1024 ? 'Desktop' : window.innerWidth >= 768 ? 'Tablet' : 'Mobile');
  console.log('🌐 WebView:', isWebView ? 'OUI (App Google, Facebook, etc.)' : 'NON (Navigateur standard)');
  
});

// Animation fadeOut pour les messages
if (!document.querySelector('style[data-app-styles]')) {
  const style = document.createElement('style');
  style.setAttribute('data-app-styles', 'true');
  style.textContent = `
    @keyframes fadeOut {
      from { opacity: 1; transform: translateY(0); }
      to { opacity: 0; transform: translateY(-20px); }
    }
  `;
  document.head.appendChild(style);
}
