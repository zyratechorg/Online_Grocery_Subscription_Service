// GSAP Scroll Trigger & Entrance Animations
document.addEventListener('DOMContentLoaded', () => {
  // Check if GSAP is loaded in the window
  if (typeof gsap === 'undefined') {
    document.documentElement.classList.add('no-gsap');
    return;
  }

  // Helper function to animate element securely using fromTo and clearing styles afterward
  const animateSection = (selector, fromProps, toProps) => {
    const el = document.querySelector(selector);
    if (!el) return;
    
    gsap.fromTo(selector, fromProps, {
      ...toProps,
      clearProps: "opacity,transform"
    });
  };

  // Hero Section Animations
  animateSection('.hero-tagline', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.2 });
  animateSection('.hero-title', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.4 });
  animateSection('.hero-desc', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.6 });
  animateSection('.hero-cta-group', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.8 });
  animateSection('.hero-image-main', { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out', delay: 0.5 });
  animateSection('.hero-image-floating', { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 1, ease: 'power2.out', delay: 1.0 });

  // Staggered reveals for Grid Items (Products, Categories, Benefits)
  const staggerReveal = (selector) => {
    const items = document.querySelectorAll(selector);
    if (items.length === 0) return;

    gsap.fromTo(items, 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.15, 
        ease: 'power2.out', 
        delay: 0.3,
        clearProps: "opacity,transform"
      }
    );
  };

  // Trigger grid item animations immediately for loaded elements, or on load
  staggerReveal('.category-card');
  staggerReveal('.product-card');
  staggerReveal('.plan-card');
  staggerReveal('.benefit-card');
  staggerReveal('.review-card');
  staggerReveal('.step-reveal');
});
