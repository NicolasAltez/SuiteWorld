const trackedButtons = document.querySelectorAll('[data-track]');

trackedButtons.forEach((button) => {
  button.addEventListener('click', () => {
    button.classList.add('button--active');
    window.setTimeout(() => button.classList.remove('button--active'), 220);

    if (window?.navigator?.vibrate) {
      window.navigator.vibrate(18);
    }

    console.info(`CTA clicked: ${button.dataset.track}`);
  });
});

const observedElements = document.querySelectorAll('[data-observe]');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.28,
    }
  );

  observedElements.forEach((element) => {
    observer.observe(element);
  });
} else {
  observedElements.forEach((element) => {
    element.classList.add('is-visible');
  });
}
