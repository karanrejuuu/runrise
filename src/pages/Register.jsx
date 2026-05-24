import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function Register(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [category, setCategory] = useState("");
    const navigate = useNavigate();
    function handleRegister(event){
        event.preventDefault();
        const userData = {
            name,
            email,
            password,
            category,
        };

        localStorage.setItem("user", JSON.stringify(userData));
        alert("Registration Successful");
        navigate("/login");
    }
    return(
        <div>
            <h1>Marathon Registration</h1>
            <form onSubmit={handleRegister}>
                <input
                    type = "text"
                    placeholder = "Enter Name"
                    value ={name}
                    onChange={(event) => setName(event.target.value)}
                />
                <br />
                <br />
                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />

                <br />
                <br />
                <input 
                    type = "password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />
                <br />
                <br />

                <select 
                    value={category}
                    onChange={(event)=>setCategory(event.target.value)}
                >
                    <option value="">Select Race Category</option>
                    <option value="5K Fun Run">5K Fun Run</option>
                    <option value="10K Challenge">10K Challenge</option>
                    <option value="Half Marathon">Half Marathon</option>

                </select>
                <br />
                <br />
                <button type="submit">
                    Register
                </button>
            </form>
        </div>
    )
}