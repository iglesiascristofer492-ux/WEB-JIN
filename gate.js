// ==========================================================
// Landing gate: 3 opciones (Minecraft / Discord / Próximamente)
// ==========================================================
const toast = document.getElementById('gateToast');
let toastTimer = null;

function showToast() {
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2200);
}

document.querySelectorAll('.gate__card').forEach((card) => {
  card.addEventListener('click', () => {
    const available = card.getAttribute('data-available') === 'true';
    if (available) {
      const target = card.getAttribute('data-target');
      window.location.href = target;
    } else {
      showToast();
    }
  });
});
