class siteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
      
      <!-- COMPONENT MARKUP GOES HERE -->
      <header class="site-header header-on-top-of-hero">
            <div class="site-logo">
  <object id="logo" type="image/svg+xml" height="41" data="media/s-logo-hover-anim.svg"></object>
</div>
        <nav class="site-nav mobile-menu">
            <button class="menu-button">
                <svg class="menu-button-navicon rotate-to-x squish-to-x" width="30" height="24">
                    <rect class="top-line" x="0" y="0" height="4" width="30"></rect>
                    <rect class="mid-line" x="0" y="10" height="4" width="30"></rect>
                    <rect class="bot-line" x="0" y="20" height="4" width="30"></rect>
                </svg>
                <span class="menu-button-text">Menu</span>
            </button>
            <ul>
                <li class="home-nav-link"><a href="index.html" >Home</a></li>
                <li class="films-nav-link"><a href="films.html">Films</a></li>
                <li class="events-nav-link"><a href="events.html">Events</a></li>
                <li class="journal-nav-link"><a href="journal.html">Journal</a></li>
            </ul>
        </nav>
    </header>
      
    `;

        // MOBILE MENU
        const siteNav = document.querySelector('.site-nav');
        const menuButton = document.querySelector('.menu-button');

        menuButton.onclick = () => {
            if (siteNav.getAttribute('data-navstate') === 'open') {
                siteNav.setAttribute('data-navstate', 'closed')
            } else {
                siteNav.setAttribute('data-navstate', 'open')
            };
        }

    };
};
customElements.define("site-header", siteHeader);