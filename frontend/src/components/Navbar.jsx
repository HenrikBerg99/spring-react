import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

function Navbar() {
    return(
        <header>
            <div id="header_wrapper">
                <nav className="main_top_nav" aria-label="Hovedmeny">
                    <Link to="/" className="logo">
                        <img src={logo} alt="Logo" />
                    </Link>
                    <div className="links">
                        <Link to="/">Hjem</Link>
                    </div>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;