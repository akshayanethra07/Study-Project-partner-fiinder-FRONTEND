import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import "./App.css";
import { useEffect, useState } from "react";
import { userAPI } from "./services/api";

function App() {
  const [data, setData] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const users = await userAPI.getUsers();
        setData(users);
      } catch (err) {
        const response = await fetch("/data.json");
        const fallbackData = await response.json();
        setData(fallbackData);
      }
    };
    fetchData();

    // Check if user is logged in
    const user = localStorage.getItem('currentUser');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
  }, []);

  return (
    <div className="App">
      <Header currentUser={currentUser} setCurrentUser={setCurrentUser} />
      <Outlet context={{ data, currentUser, setCurrentUser }} />
    </div>
  );
}

export default App;
