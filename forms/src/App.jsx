import Header from "../container/Header";
import Footer from "../container/Footer";
import LoginForm from "../container/LoginFrom";
import RegistrationForm from "../container/RegistrationFrom";
import "./App.css";
import { useState } from "react";
 
function App() {
  const [showForm,setShowForm]=useState("");
  return (
    <div>
      <Header />
      <div className="center-container">
      <div className="buttons">
       <button onClick={()=>setShowForm("")}>Home</button>
      <button onClick={()=>setShowForm("login")}>Login</button>
      <button onClick={()=>setShowForm("register")}>Register</button>
       </div>
     
        {showForm==="login"&&<LoginForm />}
        {showForm==="register"&&<RegistrationForm />}
      </div>
 
      <Footer />
    </div>
  );
}
 
export default App;