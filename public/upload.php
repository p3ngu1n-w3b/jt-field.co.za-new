<?php
/**
 * Gallery Upload Handler for cPanel
 * 
 * This script handles file uploads to the gallery directory.
 * It validates the password and file types before saving.
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

// Configuration
// IMPORTANT: Change this password in production!
$UPLOAD_PASSWORD = getenv('UPLOAD_PASSWORD') ?: 'admin123';
// Upload directly to assets/gallery/ (same as dist/assets/gallery/ after build)
$GALLERY_DIR = __DIR__ . '/assets/gallery/';
$MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB per file
$ALLOWED_TYPES = ['image/jpeg', 'image/jpg'];

// Get password from request
$password = $_POST['password'] ?? '';

// Validate password
if ($password !== $UPLOAD_PASSWORD) {
    http_response_code(401);
    echo json_encode(['success' => false, 'error' => 'Invalid password']);
    exit;
}

// Check if files were uploaded
if (!isset($_FILES['files']) || empty($_FILES['files']['name'][0])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'No files uploaded']);
    exit;
}

// Ensure gallery directory exists
if (!is_dir($GALLERY_DIR)) {
    if (!mkdir($GALLERY_DIR, 0755, true)) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'Failed to create gallery directory']);
        exit;
    }
}

$uploadedFiles = [];
$errors = [];

// Process each uploaded file
$fileCount = count($_FILES['files']['name']);
for ($i = 0; $i < $fileCount; $i++) {
    $file = [
        'name' => $_FILES['files']['name'][$i],
        'type' => $_FILES['files']['type'][$i],
        'tmp_name' => $_FILES['files']['tmp_name'][$i],
        'error' => $_FILES['files']['error'][$i],
        'size' => $_FILES['files']['size'][$i]
    ];

    // Check for upload errors
    if ($file['error'] !== UPLOAD_ERR_OK) {
        $errors[] = "File '{$file['name']}' upload error: " . $file['error'];
        continue;
    }

    // Validate file size
    if ($file['size'] > $MAX_FILE_SIZE) {
        $errors[] = "File '{$file['name']}' exceeds maximum size of " . ($MAX_FILE_SIZE / 1024 / 1024) . "MB";
        continue;
    }

    // Validate file type
    if (!in_array(strtolower($file['type']), $ALLOWED_TYPES)) {
        $errors[] = "File '{$file['name']}' is not a valid JPEG/JPG image";
        continue;
    }

    // Additional validation: check if file is actually an image
    $imageInfo = @getimagesize($file['tmp_name']);
    if ($imageInfo === false || !in_array($imageInfo[2], [IMAGETYPE_JPEG])) {
        $errors[] = "File '{$file['name']}' is not a valid JPEG image";
        continue;
    }

    // Sanitize filename
    $filename = basename($file['name']);
    $filename = preg_replace('/[^a-zA-Z0-9._-]/', '_', $filename);
    
    // Ensure .jpg or .jpeg extension
    $extension = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
    if ($extension !== 'jpg' && $extension !== 'jpeg') {
        $filename = pathinfo($filename, PATHINFO_FILENAME) . '.jpg';
    }

    // Generate unique filename if file already exists
    $targetPath = $GALLERY_DIR . $filename;
    $counter = 1;
    while (file_exists($targetPath)) {
        $nameWithoutExt = pathinfo($filename, PATHINFO_FILENAME);
        $ext = pathinfo($filename, PATHINFO_EXTENSION);
        $filename = $nameWithoutExt . '_' . $counter . '.' . $ext;
        $targetPath = $GALLERY_DIR . $filename;
        $counter++;
    }

    // Move uploaded file to gallery directory
    if (move_uploaded_file($file['tmp_name'], $targetPath)) {
        $uploadedFiles[] = $filename;
    } else {
        $errors[] = "Failed to save file '{$file['name']}'";
    }
}

// Prepare response
if (count($uploadedFiles) > 0) {
    $response = [
        'success' => true,
        'message' => 'Successfully uploaded ' . count($uploadedFiles) . ' file(s)',
        'uploaded' => $uploadedFiles
    ];
    
    if (count($errors) > 0) {
        $response['warnings'] = $errors;
    }
    
    http_response_code(200);
    echo json_encode($response);
} else {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'No files were uploaded successfully',
        'errors' => $errors
    ]);
}
?>
