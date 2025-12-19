import { useState, useEffect } from "react";
import { requestAPI } from "../services/api";
import "../Styles/Request.css";

function Requests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const data = await requestAPI.getRequests();
      setRequests(data);
    } catch (error) {
      console.error("Failed to fetch requests", error);
    }
  };

  const handleAccept = async (id) => {
    try {
      await requestAPI.updateRequest(id, "accepted");
      fetchRequests();
    } catch (error) {
      console.error("Failed to accept request", error);
    }
  };

  const handleRemove = async (id) => {
    try {
      await requestAPI.deleteRequest(id);
      fetchRequests();
    } catch (error) {
      console.error("Failed to remove request", error);
    }
  };

  return (
    <div className="requestpage">
      <h1>Partner Requests</h1>

      {requests.length === 0 ? (
        <p>No requests yet</p>
      ) : (
        requests.map((request) => (
          <div key={request._id} className="requestcard">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="profile"
            />

            <div className="requestdetails">
              <p><strong>From:</strong> {request.fromUserName}</p>
              <p><strong>To:</strong> {request.toUserName}</p>
              <p><strong>Status:</strong> {request.status}</p>
            </div>

            <div className="requestactions">
              <button className="accept" onClick={() => handleAccept(request._id)}>Accept</button>
              <button className="remove" onClick={() => handleRemove(request._id)}>Remove</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Requests;
