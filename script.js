// Mobile-first interactive behavior for brand modals and UI helpers
document.addEventListener('DOMContentLoaded', function(){
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Brand modal logic
  const brandButtons = document.querySelectorAll('.brand-item');
  const modal = document.getElementById('brandModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalImg = document.getElementById('modalImg');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.querySelector('.modal-close');
  const modalCall = document.getElementById('modalCall');
  const modalWhats = document.getElementById('modalWhats');

  const servicesListHTML = (brand) => {
    const common = [
      "Programim çelësa (këndi, all key lost kur është i mundur)",
      "Diagnozë dhe riparim ECU/TCU",
      "Riparim softuer airbag",
      "Kalibrim instrumentash dhe kodim module"
    ];
    return `<p>Shërbimet për ${brand}:</p><ul>` + common.map(s=>`<li>${s}</li>`).join('') + `</ul>`;
  }

  brandButtons.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const brand = btn.dataset.brand || btn.textContent;
      const img = btn.dataset.img || 'assets/car-placeholder.svg';
      modalTitle.textContent = brand;
      modalImg.src = img;
      modalImg.alt = brand + " - shembull foto";
      modalDesc.innerHTML = servicesListHTML(brand);
      modalCall.href = "tel:+355693731281";
      modalWhats.href = "https://wa.me/355693731281?text=Persh%C3%ABtim%2C%20dua%20informacione%20p%C3%ABr%20" + encodeURIComponent(brand);
      modal.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e){
    if(e.target === modal) closeModal();
  });
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const targetId = this.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });
});
