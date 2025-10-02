<?php
$servername = "localhost";
$username = "sharonj"; // use your db username
$password = "1234";     // use your db password
$dbname = "freshmart"; // change this

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
