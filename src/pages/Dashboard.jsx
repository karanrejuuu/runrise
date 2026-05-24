import { useNavigate } from "react-router-dom";
export default function Dashboard() {
    const navigate = useNavigate();
    function handleLogout(){
        localStorage.removeItem("user");
        navigate("/login");
    }
  const storedUser = JSON.parse(localStorage.getItem("user"));
  if(!storedUser){
    return(
        <div>
            <h1>No user found</h1>
            <p>Please register first.</p>
        </div>
    );
  }
  return(
    <div>
        <h1>Runner Dashboard</h1>
        <h2>Welcome, {storedUser.name}</h2>
        <p>Email: {storedUser.email}</p>
        <p>Race Category: {storedUser.category}</p>
        <p>You are successfully registered for RunRise Marathon 2026.</p>
        <button onClick={handleLogout}>Logout</button>
    </div>
  );
}