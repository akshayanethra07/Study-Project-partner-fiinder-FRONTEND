import { Link } from "react-router-dom";
import "../Styles/Home.css";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="content">
          <h1>Find Your Perfect Study or Project Partner</h1>
          <p>Connect with like-minded learners, build projects, and grow together.</p>

          <div className="buttons">
            {/* <Link to="/create-profile" className="btn primary">Create Profile</Link> */}
            <Link to="/search" className="btn secondary">Explore Partners</Link>
          </div>
        </div>
      </section>
      <section className="about">
        <h2>About Our Platform</h2>
        <p>
          We help students and developers find reliable study and project partners
          based on skills, interests, and goals.  
          Learn faster, collaborate better, and succeed together.
        </p>
      </section>

      
      <section className="categories">
        <h2>Explore Partner Categories</h2>

        <div className="grid">
          <Link to="/search" className="card">
            <img src="https://cdn-icons-png.flaticon.com/512/906/906175.png" alt="Study Partner" />
            <h3>Study Partners</h3>
          </Link>

          <Link to="/search" className="card">
            <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="Project Partner" />
            <h3>Project Partners</h3>
          </Link>

          <Link to="/search" className="card">
            <img src="https://cdn-icons-png.flaticon.com/512/1995/1995574.png" alt="Tech Skills" />
            <h3>Skill-Based</h3>
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;
