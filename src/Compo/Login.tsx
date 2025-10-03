import React, { useState } from "react";
import { useFormState } from "react-dom";
import type { useForm } from "react-hook-form";

function SimpleFormWithTheme() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  // const [dark, setDark] = useState(false);

  const handleSubmit = (e:any) => {
    e.preventDefault();
    alert(`username: ${username} Password: ${password}`);
  };
  // const handlerfunction=()=>{
  //   register,
  //   useFormState
  // }=useForm

  return (
    <div className="mystyle">
      <form onSubmit={handleSubmit}  className="mystyle3">
        <h2 style={{ marginBottom: "15px", textAlign: "center" }}>Login</h2>

        <div style={{ marginBottom: "10px" }}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              marginTop: "5px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            // background: dark ? "#5555ff" : "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}
export default SimpleFormWithTheme;