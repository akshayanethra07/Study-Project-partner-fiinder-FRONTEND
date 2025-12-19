import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { authAPI } from "../services/api";
import "../Styles/Auth.css";

function Signup() {
  const navigate = useNavigate();
  const { setCurrentUser } = useOutletContext();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const result = await authAPI.signup(formData);
      if (result.userId) {
        const user = { userId: result.userId, name: result.name };
        localStorage.setItem('currentUser', JSON.stringify(user));
        setCurrentUser(user);
        navigate("/create-profile");
      } else {
        alert(result.message);
      }
    } catch (error) {
      alert("Signup failed");
    }
  };

  return (
    <div className="auth-page">
      <h1>Sign Up</h1>

      <form onSubmit={handleSignup} className="auth-form">
        <input 
          type="text" 
          placeholder="Name" 
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required 
        />
        <input 
          type="email" 
          placeholder="Email" 
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          required 
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
          required 
        />

        <button type="submit">Create Account</button>
      </form>
    </div>
  );
}

export default Signup;
