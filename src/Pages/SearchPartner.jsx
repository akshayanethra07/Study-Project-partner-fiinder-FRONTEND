import { useOutletContext } from "react-router-dom";
import { useState } from "react";
import { requestAPI } from "../services/api";
import "../Styles/SearchPartner.css";

function SearchPartner() {
  const { data, currentUser } = useOutletContext();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSendRequest = async (partner) => {
    if (!currentUser) {
      alert("Please login first");
      return;
    }
    try {
      await requestAPI.sendRequest({
        fromUserId: currentUser.userId,
        fromUserName: currentUser.name,
        toUserId: partner._id,
        toUserName: partner.name
      });
      alert(`Request sent to ${partner.name}!`);
    } catch (error) {
      alert("Failed to send request");
    }
  };

  const filteredData = (data || []).filter((p) => {
    const term = searchTerm.toLowerCase();
    return (
      p.name?.toLowerCase().includes(term) ||
      p.skills?.join(", ").toLowerCase().includes(term) ||
      p.domain?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="sp-container">
      <h2 className="sp-title">Find Your Study/Project Partner</h2>

      <label><b>Search</b></label>
      <input
        type="text"
        className="sp-search"
        placeholder="Search by name, skills, domain..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="sp-grid">
        {(filteredData || []).map((p, index) => (
          <div key={index} className="sp-card">
            <h3>{p.name}</h3>
            <p><b>Qualification:</b> {p.qualification}</p>
            <p><b>Skills:</b> {Array.isArray(p.skills) ? p.skills.join(", ") : p.skills}</p>
            <p><b>Domain:</b> {p.domain}</p>
            <button className="sp-btn" onClick={() => handleSendRequest(p)}>Send Request</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchPartner;