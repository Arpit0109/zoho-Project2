import { useState } from "react";
import styles from "./AuthModal.module.css";
import { useNavigate } from "react-router-dom";

function AuthModal({ role, onClose }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔥 HANDLE SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
     const url = isLogin
              ? `${import.meta.env.VITE_API_URL}/api/auth/login`
              : `${import.meta.env.VITE_API_URL}/api/auth/register`;

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          role, // 🔥 important
        }),
      });

      const data = await res.json();
      console.log(data);

      if (!res.ok) {
        alert(data.error);
        return;
      }

      // ✅ LOGIN SUCCESS
      // ✅ LOGIN SUCCESS
        if (isLogin) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));

          alert("Login successful ✅");

          // 🔥 ROLE BASED REDIRECT
          if (data.user.role === "admin") {
            navigate("/admin/dashboard");
          } else {
            navigate("/dashboard");
          }
        } else {
        alert("Account created ✅, now login");
        setIsLogin(true);
      }

    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.close} onClick={onClose}>
          ✕
        </button>

        <h2>{isLogin ? "Login" : "Create Account"}</h2>
        <p className={styles.role}>Role: {role}</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        <p className={styles.switch}>
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Create" : " Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default AuthModal;