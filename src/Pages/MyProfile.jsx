import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { userAPI } from "../services/api";
import "../Styles/MyProfile.css";

function MyProfile() {
  const { data, currentUser, setCurrentUser } = useOutletContext();
  const [userProfile, setUserProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    if (data && currentUser) {
      console.log('Looking for user:', currentUser.userId);
      console.log('Available users:', data);
      const profile = data.find(user => user.userId === currentUser.userId);
      console.log('Found profile:', profile);
      setUserProfile(profile);
    }
  }, [data, currentUser]);

  const handleSave = async () => {
    try {
      await userAPI.updateUser(userProfile._id, editData);
      setUserProfile(editData);
      setIsEditing(false);
      alert('Profile updated successfully!');
      // Refresh data
      window.location.reload();
    } catch (error) {
      alert('Failed to update profile');
    }
  };

  if (!currentUser) {
    return (
      <div className="profilepage">
        <h1>My Profile</h1>
        <p>Please login first.</p>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="profilepage">
        <h1>My Profile</h1>
        <p>No profile found. Please create a profile first.</p>
        <button onClick={() => window.location.href = '/create-profile'}>Create Profile</button>
      </div>
    );
  }

  return (
    <>
      <div className="profilepage">
        <h1>My Profile</h1>

        <div className="profilecard">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Profile"
            className="profileimg"
          />

          <p><strong>Name:</strong> {userProfile.name}</p>
          <p><strong>Email:</strong> {userProfile.email}</p>
          <p><strong>Contact:</strong> {userProfile.contact}</p>
          <p><strong>Qualification:</strong> {userProfile.qualification}</p>
          <p><strong>Skills:</strong> {userProfile.skills}</p>
          <p><strong>Domain:</strong> {userProfile.domain}</p>
          <p><strong>Availability:</strong> {userProfile.availability}</p>
          <p><strong>Bio:</strong> {userProfile.bio}</p>

          <button className="button" onClick={() => {
            setIsEditing(true);
            setEditData(userProfile);
          }}>Edit Profile</button>
        </div>
      </div>

      {isEditing && (
        <div className="edit-modal">
          <div className="edit-form">
            <h3>Edit Profile</h3>
            <input 
              type="text" 
              placeholder="Name" 
              value={editData.name || ''}
              onChange={(e) => setEditData({...editData, name: e.target.value})}
            />
            <input 
              type="email" 
              placeholder="Email" 
              value={editData.email || ''}
              onChange={(e) => setEditData({...editData, email: e.target.value})}
            />
            <input 
              type="text" 
              placeholder="Contact" 
              value={editData.contact || ''}
              onChange={(e) => setEditData({...editData, contact: e.target.value})}
            />
            <input 
              type="text" 
              placeholder="Skills" 
              value={editData.skills || ''}
              onChange={(e) => setEditData({...editData, skills: e.target.value})}
            />
            <input 
              type="text" 
              placeholder="Domain" 
              value={editData.domain || ''}
              onChange={(e) => setEditData({...editData, domain: e.target.value})}
            />
            <textarea 
              placeholder="Bio" 
              value={editData.bio || ''}
              onChange={(e) => setEditData({...editData, bio: e.target.value})}
            ></textarea>
            <div className="edit-buttons">
              <button onClick={handleSave}>Save</button>
              <button onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MyProfile;
