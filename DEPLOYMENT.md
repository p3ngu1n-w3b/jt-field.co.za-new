# Deployment Guide for cPanel

This guide explains how to deploy the gallery upload functionality to cPanel.

## File Structure on cPanel

After building your React app, the structure on your cPanel server will be:

```
public_html/
├── index.html (from dist/)
├── assets/
│   └── gallery/ (images go here - already exists from build)
├── upload.php (copy from public/upload.php)
└── (other dist files)
```

## Setup Steps

### 1. Build Your React App

```bash
npm run build
```

This creates a `dist/` folder with your production files, including the `assets/gallery/` directory.

### 2. Upload Files to cPanel

1. Upload **all files** from `dist/` to your `public_html/` directory
2. Upload `upload.php` from `public/upload.php` to `public_html/` (same level as index.html)
3. The `assets/gallery/` directory should already exist from the build
4. Set proper permissions on the gallery directory:
   - In cPanel File Manager, navigate to `public_html/assets/gallery/`
   - Right-click → "Change Permissions" → Set to `755` or `775` (writable by server)

### 3. Configure Upload Password

**Option A: Environment Variable (Recommended)**
- In cPanel, go to "Select PHP Version" → "Options" → "Environment Variables"
- Add: `UPLOAD_PASSWORD` = `your-secure-password-here`

**Option B: Edit upload.php directly**
- Open `upload.php` in cPanel File Manager
- Find the line: `$UPLOAD_PASSWORD = getenv('UPLOAD_PASSWORD') ?: 'admin123';`
- Change `'admin123'` to your secure password

### 4. Set Environment Variable in React (Optional)

If you want to use a different password in the frontend:
- Create a `.env.production` file with: `VITE_UPLOAD_PASSWORD=your-password`
- Rebuild: `npm run build`

### 5. Verify Permissions

Make sure the gallery directory is writable:
- In cPanel File Manager, right-click `assets/gallery/`
- Select "Change Permissions"
- Set to `755` or `775` (depending on your server setup)

## Security Notes

1. **Change the default password** immediately after deployment
2. The `.htaccess` file helps secure PHP files
3. Only JPEG/JPG files are accepted
4. Maximum file size is 10MB per file (configurable in upload.php)
5. Files are validated to ensure they're actual images

## Testing

1. Visit your site: `https://yourdomain.com/upload`
2. Enter the password
3. Select JPEG/JPG images
4. Click "Upload Files"
5. Check `public_html/assets/gallery/` to verify files were uploaded
6. **Refresh your gallery page** - new images should appear immediately!

## Troubleshooting

**Upload fails:**
- Check file permissions on gallery directory (should be 755 or 775)
- Check PHP error logs in cPanel
- Verify upload.php is in the correct location
- Check that password matches in both frontend and backend

**Files not appearing in gallery:**
- **Note**: The current Gallery component uses Vite's `import.meta.glob()` which bundles images at build time
- Uploaded images are saved to `assets/gallery/` and will be included in the next build
- For immediate display, you may need to refresh the page or rebuild the app
- The images are physically on the server and will work after a rebuild

**Permission denied errors:**
- Ensure gallery directory has write permissions
- Check that the web server user (usually `nobody` or `apache`) can write to the directory
