import React from 'react'
import SignupPage from '../components/SignUpForm'
import {createUserWithEmailAndPassword,auth} from "../config/firebase"
function SignUpPage() {
    const registerUser = (values)=>{
        console.log(values)
        createUserWithEmailAndPassword(auth, values.email, values.password)
        .then((userCredential) => {
        const user = userCredential.user;
        console.log(user);
        })
        .catch((error) => {
        console.log(error);
        });
        
      }
    return (
    <SignupPage registerUser={registerUser}/>
  )
}

export default SignUpPage