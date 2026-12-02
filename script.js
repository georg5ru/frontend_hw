document.querySelectorAll('.catalog-filter__toggle').forEach((toggle) => {
  const panel = document.getElementById(toggle.getAttribute('aria-controls'));

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    panel.hidden = expanded;
  });
});

document.querySelectorAll('.cart-item__quantity input').forEach((input) => {
  input.addEventListener('change', () => {
    if (Number(input.value) < 1) input.value = '1';
  });
});
