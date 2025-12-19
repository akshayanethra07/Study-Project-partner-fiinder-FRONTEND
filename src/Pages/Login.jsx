import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { authAPI } from "../services/api";
import "../Styles/Auth.css";

function Login() {
  const navigate = useNavigate();
  const { setCurrentUser } = useOutletContext();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const result = await authAPI.login(formData);
      if (result.userId) {
        const user = { userId: result.userId, name: result.name };
        localStorage.setItem('currentUser', JSON.stringify(user));
        setCurrentUser(user);
        navigate("/");
      } else {
        alert(result.message);
      }
    } catch (error) {
      alert("Login failed");
    }
  };

  return (
    <div className="auth-page">
      <h1>Login</h1>

      <form onSubmit={handleLogin} className="auth-form">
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

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
