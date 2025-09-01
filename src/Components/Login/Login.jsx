import {FaUser, FaLock} from 'react-icons/fa';

import { useState } from 'react';

import "./Login.css";

const Login = () => {

const [username, setUsername] = useState("");
const [password, setPassword] = useState("");

const handleSubmit = (event) => {
    event.preventDeFault();

    alert("Enviando os dados:" + username + " - " + password)
};


  return (
    <div className="container">
        <form onSubmit={handleSubmit}/>
        <form>
            <h1>Login</h1>
            <div className="input-group">
                <input
                 type="email" 
                 placeholder="E-mail"
                required 
                onChange={(e) => setUsername(e.target.value)} />
                <FaUser className="icon" />
            </div>
            <div className="input-group">
                <input
                 type="password" 
                 placeholder="Senha"
                required
                onChange={(e) => setPassword(e.target.value)}/>
                <FaLock className="icon" />
            </div>

            <div className="recall-forget">
            <label className="lembre-de-mim">
                <input type="checkbox" />
                Lembre de mim
              </label>
             
            </div>

             <div>
            <button>Entrar</button>
            </div>

            <div className="singup-link">
                <p>Nao tenho uma conta? <a href="#">Registrar</a></p>
            </div>


        </form>
    </div>
  );
};

export default Login;