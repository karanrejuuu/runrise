import { Link } from "react-router-dom";
export default function Home(){
    return (
        <div>
            <h1>RunRise Marathon 2026</h1>
            <p>
                Welcome to the official Marathon registration portal.
            </p>
            <p>
                Choose your Race category and join the event!
            </p>

            <Link to="/register">
                <button>Register Now</button>
            </Link>
            <br />
            <br />
            <Link to="/login">
            <button>Login</button>
            </Link>
        </div>
    );
}