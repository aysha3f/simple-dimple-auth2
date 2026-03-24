
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import './App.css'
import { auth } from './firebase/firebase.init';
import { useState } from 'react';


function App() {
  const [user, setUser] = useState(null);

  const googleProvider = new GoogleAuthProvider();

const handleGoogleSignIn = () =>{
 signInWithPopup(auth, googleProvider).then(result =>{
  console.log(result.user)
setUser(result.user);
})
 .catch(error =>{
  console.log(error);
 })
}

  return (
    <>
<h1>Simple DImple Auth</h1>
<button onClick={handleGoogleSignIn}>Google Sign In</button>
{
  user && <div>
    <h3> user Name:{user.displayName}</h3>
  </div>
}
    </>
  )
}

export default App
