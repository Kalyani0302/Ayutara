
    // Hide loader when page fully loads
    window.addEventListener('load', () => {
      const loader = document.getElementById('pageLoader');
      setTimeout(() => {
        loader.classList.add('hidden');
      }, 2500); // Small delay for smooth effect
    });

    // Optional: For page transitions (combine with previous code)
    document.addEventListener('DOMContentLoaded', () => {
      const loader = document.getElementById('pageLoader');
      const transition = document.getElementById('pageTransition');

      // Show loader on link click
      document.querySelectorAll('a[href]').forEach(link => {
        if (link.hostname === location.hostname && link.href !== location.href) {
          link.addEventListener('click', e => {
            e.preventDefault();
            loader.classList.remove('hidden');
            if (transition) transition.classList.add('active');

            setTimeout(() => {
              window.location.href = link.href;
            }, 800);
          });
        }
      });
    });
  