import { useState, useRef } from 'react'

// Password - in production, this should be in an environment variable
// For now, you can change this password or set it via VITE_UPLOAD_PASSWORD env var
const UPLOAD_PASSWORD = import.meta.env.VITE_UPLOAD_PASSWORD || 'admin123'

function Upload() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [authenticatedPassword, setAuthenticatedPassword] = useState('')
  const [error, setError] = useState('')
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === UPLOAD_PASSWORD) {
      setIsAuthenticated(true)
      setAuthenticatedPassword(password) // Store the authenticated password
      setError('')
    } else {
      setError('Incorrect password. Please try again.')
      setPassword('')
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const imageFiles = files.filter(file => 
      file.type.startsWith('image/') && 
      (file.type === 'image/jpeg' || file.type === 'image/jpg')
    )
    
    if (imageFiles.length !== files.length) {
      setUploadStatus('Only JPEG/JPG images are allowed. Some files were filtered out.')
    }
    
    setUploadedFiles(prev => [...prev, ...imageFiles])
  }

  const handleRemoveFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleUpload = async () => {
    if (uploadedFiles.length === 0) {
      setUploadStatus('Please select at least one image to upload.')
      return
    }

    setIsUploading(true)
    setUploadStatus('Uploading files...')

    try {
      // Create FormData to send files and password
      const formData = new FormData()
      // Use the authenticated password that was stored during login
      formData.append('password', authenticatedPassword || UPLOAD_PASSWORD)
      
      // Append all files
      uploadedFiles.forEach((file) => {
        formData.append('files[]', file)
      })

      // Send to PHP backend
      const response = await fetch('/upload.php', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setUploadStatus(
          data.message + 
          (data.warnings && data.warnings.length > 0 
            ? '. Warnings: ' + data.warnings.join(', ') 
            : '')
        )
        setUploadedFiles([])
        
        // Reset file input
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
      } else {
        setUploadStatus('Error: ' + (data.error || 'Failed to upload files'))
      }
    } catch (err) {
      setUploadStatus('Error uploading files. Please check your connection and try again.')
      console.error('Upload error:', err)
    } finally {
      setIsUploading(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
        <div className="w-full max-w-md">
          <div className="rounded-xl border border-slate-800/90 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-8 shadow-[0_26px_90px_rgba(15,23,42,1)]">
            <h1 className="text-2xl font-semibold tracking-tight text-brand-primary mb-2">
              Gallery Upload
            </h1>
            <p className="text-sm text-slate-300 mb-6">
              Please enter the password to access the upload page.
            </p>
            <form onSubmit={handlePasswordSubmit}>
              <div className="mb-4">
                <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setError('')
                  }}
                  className="w-full rounded-lg border border-slate-800 bg-slate-900/50 px-4 py-3 text-slate-200 placeholder-slate-500 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20 transition"
                  placeholder="Enter password"
                  autoFocus
                />
                {error && (
                  <p className="mt-2 text-sm text-red-400">{error}</p>
                )}
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_14px_45px_rgba(95,214,249,0.4)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_60px_rgba(95,214,249,0.6)] hover:brightness-110"
              >
                Access Upload Page
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-brand-primary mb-2">
            Gallery Upload
          </h1>
          <p className="text-slate-300">
            Upload images to add them to the gallery. Only JPEG/JPG files are supported.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800/90 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-8 shadow-[0_26px_90px_rgba(15,23,42,1)]">
          {/* File Input */}
          <div className="mb-6">
            <label
              htmlFor="file-upload"
              className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-700 rounded-lg cursor-pointer bg-slate-900/30 hover:bg-slate-900/50 hover:border-brand-primary/50 transition"
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg
                  className="w-10 h-10 mb-3 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                <p className="mb-2 text-sm text-slate-300">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-slate-500">JPEG/JPG only</p>
              </div>
              <input
                id="file-upload"
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/jpeg,image/jpg"
                multiple
                onChange={handleFileSelect}
              />
            </label>
          </div>

          {/* Uploaded Files Preview */}
          {uploadedFiles.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-slate-200 mb-4">
                Selected Files ({uploadedFiles.length})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="relative group aspect-square overflow-hidden rounded-lg border border-slate-800 bg-slate-900/50"
                  >
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      className="h-full w-full object-cover"
                    />
                    <button
                      onClick={() => handleRemoveFile(index)}
                      className="absolute top-2 right-2 rounded-full bg-red-500/90 p-1.5 text-white opacity-0 group-hover:opacity-100 transition"
                      aria-label="Remove file"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 bg-slate-900/90 p-2">
                      <p className="text-xs text-slate-300 truncate">{file.name}</p>
                      <p className="text-xs text-slate-500">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upload Status */}
          {uploadStatus && (
            <div
              className={`mb-6 rounded-lg p-4 ${
                uploadStatus.includes('Error') || uploadStatus.includes('Please')
                  ? 'bg-red-500/10 border border-red-500/20 text-red-400'
                  : 'bg-brand-primary/10 border border-brand-primary/20 text-brand-primary'
              }`}
            >
              <p className="text-sm">{uploadStatus}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleUpload}
              disabled={uploadedFiles.length === 0 || isUploading}
              className="flex-1 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_14px_45px_rgba(95,214,249,0.4)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_60px_rgba(95,214,249,0.6)] hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {isUploading ? 'Processing...' : `Upload ${uploadedFiles.length} File(s)`}
            </button>
            <button
              onClick={() => {
                setUploadedFiles([])
                setUploadStatus('')
                if (fileInputRef.current) {
                  fileInputRef.current.value = ''
                }
              }}
              className="rounded-full border border-slate-700 bg-slate-800/50 px-6 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              Clear All
            </button>
          </div>

          {/* Instructions */}
          <div className="mt-8 rounded-lg border border-slate-800 bg-slate-900/30 p-4">
            <h4 className="text-sm font-semibold text-slate-200 mb-2">Instructions:</h4>
            <ol className="text-xs text-slate-400 space-y-1 list-decimal list-inside">
              <li>Select JPEG/JPG images using the upload area above</li>
              <li>Review the selected files in the preview</li>
              <li>Click "Upload Files" to upload the images</li>
              <li>Restart the development server to see the new images in the gallery</li>
            </ol>
            <p className="mt-3 text-xs text-slate-500">
              Note: For production use, you'll need a backend server to handle file uploads directly.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Upload
