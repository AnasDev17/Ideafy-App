import React from "react";
import LoginForm from "../components/LoginFrom";
import { signInWithEmailAndPassword } from "firebase/auth"; 
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate(); 
    const  loginUser =(values)=>{
      signInWithEmailAndPassword(auth, values.email, values.password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log(user);
        navigate("/");
      })
      .catch((error) => {
        console.error("❌ Login Error:", error.message);
        alert("Login failed: " + error.message);
      });
  };

  return <LoginForm onFinish={loginUser} />; // ✅ pass function to LoginForm
}

export default LoginPage;
