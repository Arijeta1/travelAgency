function Footer(props) {
    return (
        <footer lang="en" className="nextstop-footer">
            <div className="nextstop-footer__inner">
                <div className="nextstop-footer__grid">
                    <div className="nextstop-footer__brand">
                        <a className="nextstop-footer__logo" href={props.site + "/home.html"}>
                            NextStop Travel
                        </a>
                        <p>
                            Explore the Balkans with thoughtfully planned trips,
                            from the Albanian Riviera to the mountains of Rugova.
                        </p>
                    </div>

                    <nav className="nextstop-footer__group" aria-label="Footer destinations">
                        <h2>Destinations</h2>
                        <ul>
                            <li><a href={props.site + "/ksamil.html"}>Ksamil</a></li>
                            <li><a href={props.site + "/theth.html"}>Theth</a></li>
                            <li><a href={props.site + "/rugove.html"}>Rugova</a></li>
                            <li><a href={props.site + "/ulqin.html"}>Ulcinj</a></li>
                            <li><a href={props.site + "/destinations.html"}>All Destinations</a></li>
                        </ul>
                    </nav>

                    <div className="nextstop-footer__group">
                        <h2>Contact</h2>
                        <p>Have a question or want to plan a trip?</p>
                        <a className="nextstop-footer__contact" href="#top">
                            Contact Us <span aria-hidden="true">→</span>
                        </a>
                    </div>
                </div>

                <div className="nextstop-footer__bottom">
                    <p>&copy; 2026 NextStop Travel. All rights reserved.</p>

                    <nav className="nextstop-footer__actions" aria-label="Footer shortcuts">
                        <a href={props.site + "/home.html"}>Home</a>
                        <a className="nextstop-footer__top" href="#top">
                            Back to Top <span aria-hidden="true">↑</span>
                        </a>
                    </nav>

                </div>
            </div>
        </footer>
    );
}

export default Footer;
