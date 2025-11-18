import { useState } from "react";
 
function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 
  const handleSubmit = (e) => {
    e.preventDefault();
 
    if (email === "" || password === "") {
      alert("Email and Password are required");
      return;
    }
 
 
 
    alert(`Login Successful!\nEmail: ${email}\nPassword: ${password}`);
  };
 
  return (
    <div className="form-box">
      <h3>Login</h3>
 
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
 
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
 
        <button>Login</button>
      </form>
    </div>
  );
}
 
export default LoginForm;