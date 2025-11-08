// se Importa React para usar JSX
import React, { useState } from "react";

// Importamos el archivo de estilos del login 
import "../styles/login.css";


// Componente funcional Login
const Login = () => {

  // Estados para almacenar los valores ingresados por el usuario
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

  // Función que se ejecuta cuando el usuario hace clic en "Iniciar sesión"
const handleLogin = (e) => {
    e.preventDefault();  // Evita que la página se recargue
    console.log("Correo:", email);
    console.log("Contraseña:", password);

};
return (
    <div className="login-container">
      {/* Título del formulario */}
    <h2>Sistema Dental - Inicio de Sesión</h2>

    <form onSubmit={handleLogin} className="login-form">
        
        {/* Campo de correo */}
        <label>Correo electrónico</label>
        <input 
        type="email" 
        placeholder="Ingrese su correo"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required  
        />

        {/* Campo de contraseña */}
        <label>Contraseña</label>
        <input 
        type="password" 
        placeholder="Ingrese su contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required  
        />

        {/* Botón de enviar */}
        <button type="submit">Iniciar Sesión</button>
    </form>
</div>
);
};

// Exportamos el componente para poder usarlo en la aplicación
export default Login;                                            