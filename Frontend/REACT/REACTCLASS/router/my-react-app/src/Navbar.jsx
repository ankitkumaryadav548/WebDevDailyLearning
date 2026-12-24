import { Link } from "react-router-dom";

function Navbar() {

    return (

        <nav>

            <Link to="/">Home</Link>

            <Link to="/login">Login</Link>

            <Link to="/donors">Donors</Link>

        </nav>

    );

}

export default Navbar;
