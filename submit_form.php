<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Retrieve form data
    $firstName = htmlspecialchars($_POST['first_name']);
    $lastName = htmlspecialchars($_POST['last_name']);
    $phone = htmlspecialchars($_POST['phone_number']);
    $email = htmlspecialchars($_POST['email']);
    $state = htmlspecialchars($_POST['state']);
    
    // Handle file upload (optional)
    $file = $_FILES['file'];
    $uploadedFilePath = '';
    if ($file['error'] === UPLOAD_ERR_OK) {
        $uploadDirectory = "uploads/"; // Ensure this directory exists and is writable
        $uploadedFilePath = $uploadDirectory . basename($file['name']);
        move_uploaded_file($file['tmp_name'], $uploadedFilePath);
    }

    // Email configuration
    $to = "saquiali158@gmail.com"; // Your email address
    $subject = "New Form Submission";
    $message = "
    You have received a new form submission.\n\n
    First Name: $firstName\n
    Last Name: $lastName\n
    Phone Number: $phone\n
    Email: $email\n
    State: $state\n";
    
    // Add file path if a file was uploaded
    if ($uploadedFilePath) {
        $message .= "Uploaded File: $uploadedFilePath\n";
    }

    $headers = "From: no-reply@yourdomain.com\r\n";

    // Send email
    if (mail($to, $subject, $message, $headers)) {
        echo "Thank you! Your form was submitted successfully.";
    } else {
        echo "There was an error sending the email. Please try again.";
    }
}
?>
