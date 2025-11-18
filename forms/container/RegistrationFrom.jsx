import { useState } from "react";
 
function RegistrationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
 
  const handleSubmit = (e) => {
    e.preventDefault();
 
    if (!name || !email || !password || !confirmPassword) {
      alert("All fields are required!");
      return;
    }
 
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
   
    alert("Registration Successful!");
  };
 
  return (
    <div className="form-box">
      <h3>Register</h3>
 
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
 
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
 
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
 
        <label>Confirm Password</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
 
        <button>Register</button>
      </form>
    </div>
  );
}
 
export default RegistrationForm;