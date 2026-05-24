import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function Login(){
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    const navigate = useNavigate();
    function handleLogin(event){
        event.preventDefault();
        const storedUser =
            JSON.parse(localStorage.getItem("user"));
            if (!storedUser){
                alert("No registration user found");
                return;

            }
            if(
                email === storedUser.email &&
                password === storedUser.password
            ){
                alert("Login Successfull");
                navigate("/dashboard");
            }
            else{
                alert("Invalid Email or Password");
            }
    }
    return (
        <div>
            <h1>Login</h1>
            <form onSubmit={handleLogin}>
                <input 
                    type = "email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(event)=>setEmail(event.target.value)}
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
                    <button type="submit">
                        Login
                    </button>
            </form>
        </div>
    );}