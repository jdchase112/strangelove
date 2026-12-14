class siteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
      
      <!-- COMPONENT MARKUP GOES HERE -->
      <header class="site-header header-on-top-of-hero">
            <div class="site-logo">
                <a href="index.html">
                    <svg width="41" height="41" viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.5936 24.9177C16.8116 26.7363 18.4558 27.7784 20.9242 27.7784C23.3926 27.7784 24.086 26.8235 24.086 26.0469C24.086 25.1357 23.4798 24.573 21.8316 24.1412L16.8512 22.8852C12.1283 21.7163 9.92144 19.2479 9.92144 15.5196C9.92144 11.2326 13.2575 7.98364 19.9733 7.98364C26.2097 7.98364 29.8945 10.8007 30.3699 15.9118H23.1787C23.0044 14.1368 21.574 13.2255 19.7118 13.2255C17.8496 13.2255 16.9819 13.9625 16.9819 14.9134C16.9819 15.7375 17.5881 16.3001 19.28 16.732L24.1732 17.988C28.7653 19.2004 31.1465 21.4548 31.1465 25.31C31.1465 29.7277 27.7232 33.0203 20.532 33.0203C13.3407 33.0203 9.61635 29.5098 9.39844 24.9177H16.5897H16.5936Z"/>
<path d="M0 0V41H40.5523V0H0ZM35.6313 36.079H4.92095V4.92491H35.6313V36.079Z"/>
</svg>
                </a>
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