<?php
$servername = "127.0.0.1:33061";
$username_db = "root";
$password_db = ""; // Tu contraseña
$dbname = "KitchenLink";

// Crea la conexión
$conn = new mysqli($servername, $username_db, $password_db, $dbname);

// Verifica la conexión
if ($conn->connect_error) {
    // Guarda el error real en un log privado del servidor
    error_log("Error de conexión a la base de datos: " . $conn->connect_error);
    
    // Muestra un mensaje genérico y seguro al usuario
    die("Hubo un problema de conexión. Por favor, intente más tarde.");
}
?>