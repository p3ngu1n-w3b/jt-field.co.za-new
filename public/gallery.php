<?php
/**
 * Gallery Images List Endpoint
 * 
 * Returns a list of all images in the gallery directory,
 * sorted by modification date (newest first).
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

// Gallery directory path
$GALLERY_DIR = __DIR__ . '/assets/gallery/';

// Check if gallery directory exists
if (!is_dir($GALLERY_DIR)) {
    http_response_code(200);
    echo json_encode(['images' => []]);
    exit;
}

$images = [];

// Get all JPEG/JPG files from the gallery directory
$files = glob($GALLERY_DIR . '*.{jpg,jpeg,JPG,JPEG}', GLOB_BRACE);

if ($files !== false) {
    foreach ($files as $file) {
        $filename = basename($file);
        $filepath = '/assets/gallery/' . $filename;
        $mtime = filemtime($file);
        
        $images[] = [
            'filename' => $filename,
            'path' => $filepath,
            'mtime' => $mtime
        ];
    }
    
    // Sort by modification time (newest first)
    usort($images, function($a, $b) {
        return $b['mtime'] - $a['mtime'];
    });
}

http_response_code(200);
echo json_encode(['images' => $images]);
?>
