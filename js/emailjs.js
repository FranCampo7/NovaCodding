  document.addEventListener('DOMContentLoaded', function () {
  
    emailjs.init('L1QYGo6OT4hGHy4RE');
  
    const form = document.getElementById('contactForm');
    const statusEl = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');
  
    if (!form) return;
  
    form.addEventListener('submit', function (e) {
      e.preventDefault();
  
      const nombre = form.querySelector('[name="nombre"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const mensaje = form.querySelector('[name="mensaje"]').value.trim();
  
      if (!nombre || !email || !mensaje) {
        showStatus('Por favor completá todos los campos requeridos.', 'error');
        return;
      }
  
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
      submitBtn.style.opacity = '0.7';
  
      emailjs.sendForm('service_ktgxmti', 'template_sio1t56', form)
        .then(() => {
          showStatus('¡Mensaje enviado con éxito! Te contactamos en menos de 24hs.', 'success');
          form.reset();
        })
        .catch((error) => {
          console.error('EmailJS error:', error);
          showStatus('Error al enviar. Escribinos directamente por WhatsApp.', 'error');
        })
        .finally(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Enviar consulta';
          submitBtn.style.opacity = '1';
        });
    });
  
    function showStatus(message, type) {
      statusEl.textContent = message;
      statusEl.className = type;
      statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  
  });
  
