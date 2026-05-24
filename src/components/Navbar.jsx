import { Link } from "react-router-dom";
export default function Navbar(){
    return(
        <nav>
            <h2>RunRise</h2>
            <Link to="/">Home</Link>
            {" | "}
            <Link to="/register">Register</Link>
            {" | "}
            <Link to="/login">Login</Link>
            {" | "}
            <Link to="/Dashboard">Dashboard</Link>
        </nav>
    );
}