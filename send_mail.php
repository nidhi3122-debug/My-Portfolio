<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $message = htmlspecialchars($_POST['message']);

    // Your email address where messages will be sent
    $to = "nidhiiifreelance@gmail.com";  // <-- replace with your email
    $subject = "Portfolio Contact Form - Message from $name";
    $body = "Name: $name\nEmail: $email\n\nMessage:\n$message";

    $headers = "From: $email";

    if (mail($to, $subject, $body, $headers)) {
    echo "<div style='font-family:sans-serif;text-align:center;padding:50px;'>
            <h2 style='color:green;'>✅ Message sent successfully!</h2>
            <a href='index.html'>Go back to Portfolio</a>
          </div>";
} else {
    echo "<div style='font-family:sans-serif;text-align:center;padding:50px;'>
            <h2 style='color:red;'>❌ Failed to send message.</h2>
            <a href='index.html'>Try Again</a>
          </div>";
}


