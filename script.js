// Modern interactive behaviors
document.addEventListener('DOMContentLoaded', function(){
  // footer year
  const y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if(navToggle && mobileNav){
    navToggle.addEventListener('click', ()=>{
      const opened = mobileNav.getAttribute('aria-hidden') !== 'false';
      mobileNav.setAttribute('aria-hidden', opened ? 'false' : 'true');
      mobileNav.style.display = opened ? 'flex' : 'none';
    });
  }

  // Brand modal logic with simple carousel placeholder
  const brandButtons = document.querySelectorAll('.brand-item');
  const modal = document.getElementById('brandModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalImg = document.getElementById('modalImg');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.querySelector('.modal-close');
  const modalCall = document.getElementById('modalCall');
  const modalWhats = document.getElementById('modalWhats');

  function servicesFor(brand){
    const common = [
      'Programim çelësa (përfshirë all key lost kur është i mundur)',
      'Diagnozë dhe riparim ECU/TCU',
      'Riparim softuer airbag',
      'Kalibrim instrumentash dhe kodim module'
    ];
    return '<ul>' + common.map(s => '<li>'+s+'</li>').join('') + '</ul>';
  }

  brandButtons.forEach(btn => {
    btn.addEventListener('click', ()=>{
      const brand = btn.dataset.brand || btn.textContent;
      const img = btn.dataset.img || 'assets/hero-car.svg';
      modalTitle.textContent = brand;
      modalImg.src = img;
      modalImg.alt = brand + ' - shembull foto';
      modalDesc.innerHTML = '<p>Shërbimet për '+brand+':</p>' + servicesFor(brand);
      modalCall.href = 'tel:+355693731281';
      modalWhats.href = 'https://wa.me/355693731281?text=' + encodeURIComponent('Persh%C3%ABtim, dua informacion per ' + brand);
      modal.setAttribute('aria-hidden','false');
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    });
  });

  if(modalClose){ modalClose.addEventListener('click', closeModal); }
  if(modal){ modal.addEventListener('click', function(e){ if(e.target === modal) closeModal(); }); }
  function closeModal(){ modal.setAttribute('aria-hidden','true'); modal.style.display = 'none'; document.body.style.overflow = ''; }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const targetId = this.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
    });
  });

  // Lazyload images (native) - already using loading="lazy"

  // Accessibility: focus trap small for modal (basic)
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ closeModal(); } });
});
