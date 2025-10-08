import { useEffect, useState } from "react";
import styles from "../Css/login.module.css";
import { getItemName } from "./setItem";
import { useNavigate } from "react-router-dom";
export function Login() {
    const navigate=useNavigate()
    useEffect(()=>{
        const name=getItemName()
        if (name!="Err"){
            navigate("/Home")
        }
    },[])
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic empty check
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setError("");

  };

  return (
    <div className={styles["login-container"]}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className={styles['error']}>{error}</p>}

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
