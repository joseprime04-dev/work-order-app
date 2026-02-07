import React, {useState} from "react";
function Login({onLoginSuccess}) {
    const[username, setUsername] = useState("");
    const[password, setPassword] = useState("");
    const[message, setMessage] = useState("");
function handleLogin() {
 if (username=== "admin" && password === "1234") {
    onLoginSuccess();
} else {
    setMessage("login Failed");
}
}
 return (
  <div>
        <h1>Login</h1>
    <label>Username
        <input type="text" 
        value= {username} 
        onChange={(event) =>setUsername(event.target.value)}/>
        </label>
        <br/>
        <label>Password
        <input type="password"
        value={password}
        onChange={(event) =>setPassword(event.target.value)}/>
        </label>
        <br/>
        <button type="button" onClick={handleLogin}>
        Login
        </button>
    <p>{message}</p>
        </div>
 );
}
export default Login;