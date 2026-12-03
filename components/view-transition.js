// Native cross-document view transitions are enabled via CSS:
// @view-transition { navigation: auto; }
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

    let clickedCard = null;

    const applyBoogieNightsNames = (card) => {
        if (!card) return;
        card.style.viewTransitionName = 'boogie-nights-card';
        const posterBorder = card.querySelector('.poster-border');
        if (posterBorder) {
            posterBorder.style.viewTransitionName = 'boogie-nights-poster';
        }
    };

    const clearBoogieNightsNames = () => {
        document
            .querySelectorAll('.movie-card, .movie-card .poster-border')
            .forEach((el) => {
                el.style.viewTransitionName = '';
            });
        clickedCard = null;
    };

    // Track the exact clicked slide (even among cloned Swiper slides)
    document.addEventListener('click', (event) => {
        const link = event.target.closest('a[href*="boogienights.html"]');
        if (link) {
            clickedCard = link.closest('.movie-card');
        }
    });

    // Outgoing page snapshot (index.html -> boogienights.html)
    window.addEventListener('pageswap', (event) => {
        if (!event.viewTransition) return;

        if (clickedCard) {
            applyBoogieNightsNames(clickedCard);
        }
    });

    // Incoming page snapshot (handles both forward cleanup and backward return morph)
    window.addEventListener('pagereveal', (event) => {
        if (!event.viewTransition) return;

        // If returning to index.html from boogienights.html, tag the first visible slide
        const fromUrl = event.activation?.from?.url || document.referrer || '';
        if (
            document.body.classList.contains('page-home') &&
            fromUrl.includes('boogienights.html')
        ) {
            const visibleSlide =
                document.querySelector('.swiper-slide-active.boogie-nights') ||
                document.querySelector('.swiper-slide-visible.boogie-nights') ||
                document.querySelector('.movie-card.boogie-nights');

            applyBoogieNightsNames(visibleSlide);
        }

        event.viewTransition.finished.finally(() => {
            clearBoogieNightsNames();
        });
    });
})();