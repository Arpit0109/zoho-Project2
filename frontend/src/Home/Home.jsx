import { useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import RoleCard from "../components/RoleCard/RoleCard";
import Footer from "../components/Footer/Footer";
import AuthModal from "../components/AuthModal/AuthModal";

import styles from "./Home.module.css";

function Home() {
  const [showModal, setShowModal] = useState(false);
  const [role, setRole] = useState("");

  return (
    <div className={styles.container}>
      <Navbar />
      <Hero />

      <div className={styles.cards}>
        <RoleCard
          title="Admin Access"
          desc="Full control over nodes, commands, and schedules"
          buttonText="Login as Admin"
          type="admin"
          onClick={() => {
            setRole("admin");
            setShowModal(true);
          }}
        />

        <RoleCard
          title="User Access"
          desc="View system status and command history"
          buttonText="Login as User"
          type="user"
          onClick={() => {
            setRole("user");
            setShowModal(true);
          }}
        />
      </div>

      <Footer />

      {/* ✅ Modal */}
      {showModal && (
        <AuthModal
          role={role}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

export default Home;