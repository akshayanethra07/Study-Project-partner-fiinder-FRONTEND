import { useForm } from "react-hook-form";
import { useNavigate, useOutletContext } from "react-router-dom";
import { userAPI } from "../services/api";
import "../Styles/CreateProfile.css";

function CreateProfile() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const { currentUser } = useOutletContext();

  const onSubmit = async (data) => {
    try {
      const profileData = {
        ...data,
        userId: currentUser?.userId,
        userName: currentUser?.name
      };
      await userAPI.addUser(profileData);
      alert("Profile created successfully!");
      navigate("/profile");
    } catch (error) {
      alert("Failed to create profile");
    }
  };

  return (
    <div className="container">
      <h2 className="title">Create Your Profile</h2>

      <form className="form" onSubmit={handleSubmit(onSubmit)}>
        <label><b>Name</b></label>
        <input type="text" placeholder="Enter Your Name" {...register("name")} />

        <label><b>Contact</b></label>
        <input type="number" placeholder="Enter Your Contact" {...register("contact")} />

        <label><b>E-mail</b></label>
        <input type="text" placeholder="Enter Your E-mail" {...register("email")} />

        <label><b>Qualification</b></label>
        <select {...register("qualification")}>
          <option value="">Select Qualification</option>
          <option>BE CSE</option>
          <option>BTech IT</option>
          <option>BCA</option>
          <option>MCA</option>
          <option>BSc CS</option>
          <option>MSc CS</option>
        </select>

        <label><b>Skills</b></label>
        <input type="text" placeholder="Enter Your Skills" {...register("skills")} />

        <label><b>Preferred Domain</b></label>
        <input type="text" placeholder="Enter Your Preferred Domain" {...register("domain")} />

        <label><b>Availability</b></label>
        <select {...register("availability")}>
          <option value="">Select Availability</option>
          <option>Morning</option>
          <option>Evening</option>
          <option>Weekends</option>
        </select>

        <label><b>Short Bio</b></label>
        <textarea placeholder="Write about yourself..." {...register("bio")}></textarea>

        <button type="submit" className="save">Save</button>
      </form>
    </div>
  );
}

export default CreateProfile;