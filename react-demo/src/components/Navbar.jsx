function Navbar(props) {
    return (
        <header className="header">
            <nav className="navbar" aria-label="Main">
                <a href={props.site + "/home.html"} className="logo">NextStop<span id="logo">TRAVEL</span></a>
                <ul className="nav-menu">
                    <li className="nav-item"><a className="nav-link" href={props.site + "/home.html"}>Home Page</a></li>
                    <li className="nav-item"><a className="nav-link" href={props.site + "/destinations.html"}>Destinations</a></li>
                    <li className="nav-item"><a className="nav-link" href={props.site + "/aboutus.html"}>About Us</a></li>
                    <li className="nav-item"><a className="nav-link active" href="#top" aria-current="page">Contact Us</a></li>
                </ul>
                <a className="btn-kerko-oferte" href="#quote">Request a Quote</a>
            </nav>
        </header>
    );
}

export default Navbar;
