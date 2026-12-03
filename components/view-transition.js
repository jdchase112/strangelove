(() => {
    const supported =
        typeof document.startViewTransition === 'function' ||
        (typeof CSS !== 'undefined' &&
            typeof CSS.supports === 'function' &&
            (CSS.supports('view-transition-name: hero') ||
                CSS.supports('selector(::view-transition-group(root))')));

    if (!supported) {
        console.info(
            '[strangelove] View Transitions API is not supported in this browser. Navigation will work without animated transitions.'
        );
        return;
    }

    // Track the exact clicked poster (even inside cloned Swiper slides)
    let clickedPoster = null;

    document.addEventListener('click', (event) => {
        const link = event.target.closest('a[href*="boogienights.html"]');
        if (link) {
            clickedPoster = link.querySelector('.boogie-nights-poster');
        }
    });

    window.addEventListener('pageswap', (event) => {
        if (!event.viewTransition) return;

        // If user clicked a Boogie Nights card on index.html, tag only that instance
        if (clickedPoster) {
            clickedPoster.style.viewTransitionName = 'boogie-nights';
        }
    });

    window.addEventListener('pagereveal', (event) => {
        if (!event.viewTransition) return;

        // Clean up inline transition names after the snapshot finishes
        event.viewTransition.finished.finally(() => {
            document.querySelectorAll('.boogie-nights-poster').forEach((img) => {
                img.style.viewTransitionName = '';
            });
            clickedPoster = null;
        });
    });
})();