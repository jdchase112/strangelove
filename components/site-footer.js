class siteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
      
    <!-- COMPONENT MARKUP GOES HERE -->
    <footer class="site-footer">
            <div class="container-1400">
                <div class="footer-split">
                    <div class="footer-content">
                        <div class="contact">
                            <div class="footer-eyebrow">Contact</div>
                            <ul class="footer-info">
                                <address>(702) 564–9963</address>
                                <address>strangelove@cinema.com</address>
                            </ul>
                        </div>
                        <div class="address">
                            <div class="footer-eyebrow">Address</div>
                            <ul class="footer-info">
                                <address>1974 N Aliante Pkwy
                                    </br>
                                    North Las Vegas, NV 89084</address>
                            </ul>
                        </div>
                    </div>
                    <ul class="footer-nav">
                        <li class="footer-nav-link home-nav-link"><a href="index.html">Home</a></li>
                        <li class="footer-nav-link films-nav-link"><a href="films.html">Films</a></li>
                        <li class="footer-nav-link events-nav-link"><a href="events.html">Events</a></li>
                        <li class="footer-nav-link journal-nav-link"><a href="journal.html">Journal</a></li>
                    </ul>
                </div>
                <hr>
                <img src="media/strangelove-logo.svg" width="1400px">
            </div>
        </footer>
      
    `;

        // COMPONENT JAVASCRIPT GOES HERE  
        // const myDiv = document.querySelector(".mydiv");
        // console.log(myDiv);

    };
};
customElements.define("site-footer", siteFooter);