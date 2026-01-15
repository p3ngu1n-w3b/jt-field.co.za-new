import { useState, useEffect, useMemo } from 'react'

// Dynamically import all images from the gallery folder
const imageModules = import.meta.glob('../assets/gallery/*.{jpeg,jpg}', { eager: true }) as Record<string, { default: string }>

// Extract image URLs and shuffle them for variety
const allImages = Object.values(imageModules).map(module => module.default)

// Shuffle function to randomize image order
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

const GRID_SIZE = 4 // 4 images in a row
const ROTATION_INTERVAL = 5000 // 5 seconds
const FADE_DURATION = 500 // 500ms fade transition

function Gallery() {
  // Shuffle images once on mount
  const shuffledImages = useMemo(() => shuffleArray(allImages), [])
  
  // State to track current image index for each grid block
  const [imageIndices, setImageIndices] = useState<number[]>(() => {
    // Initialize each block with a different starting index
    const imagesLength = allImages.length || 1
    return Array.from({ length: GRID_SIZE }, (_, i) => i % imagesLength)
  })

  // State for fade transitions
  const [isFading, setIsFading] = useState(false)

  // State for scattered image rotation
  const [scatteredImageIndex, setScatteredImageIndex] = useState(0)
  const [scatteredIsFading, setScatteredIsFading] = useState(false)

  // State for modal
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalImages, setModalImages] = useState<string[]>([])
  const [isLoadingModalImages, setIsLoadingModalImages] = useState(false)

  useEffect(() => {
    if (shuffledImages.length === 0) return

    // Preload images for smooth transitions
    const preloadImages = (indices: number[]) => {
      indices.forEach(index => {
        const img = new Image()
        img.src = shuffledImages[index % shuffledImages.length]
      })
    }

    // Preload initial images
    preloadImages(imageIndices)
    preloadImages([scatteredImageIndex])

    const interval = setInterval(() => {
      // Start fade out
      setIsFading(true)
      setScatteredIsFading(true)
      
      // After fade duration, change images
      setTimeout(() => {
        setImageIndices(() => {
          // Shuffle the indices randomly instead of just incrementing
          const shuffled = shuffleArray([...Array(shuffledImages.length).keys()])
          const next = Array.from({ length: GRID_SIZE }, (_, i) => shuffled[i % shuffled.length])
          // Preload next batch
          preloadImages(next)
          return next
        })
        
        setScatteredImageIndex(prev => {
          const next = (prev + 1) % shuffledImages.length
          preloadImages([next])
          return next
        })
        
        // Fade in
        setIsFading(false)
        setScatteredIsFading(false)
      }, FADE_DURATION)
    }, ROTATION_INTERVAL)

    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shuffledImages.length])

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        setIsModalOpen(false)
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isModalOpen])

  // Fetch gallery images when modal opens (sorted by modification date, newest first)
  useEffect(() => {
    if (isModalOpen) {
      setIsLoadingModalImages(true)
      fetch('/gallery.php')
        .then(res => res.json())
        .then(data => {
          if (data.images && Array.isArray(data.images)) {
            // Extract image paths (already sorted by PHP by modification date, newest first)
            const fetchedImages = data.images.map((img: { path: string; mtime: number }) => img.path)
            
            // Helper function to extract filename from path for comparison
            const getFilename = (path: string) => {
              // Handle both absolute paths (/assets/gallery/file.jpg) and relative paths
              const parts = path.split('/')
              return parts[parts.length - 1]
            }
            
            // Get filenames from fetched images
            const fetchedImageFilenames = new Set(fetchedImages.map((path: string) => getFilename(path)))
            
            // Combine: fetched images first (already sorted newest first), then static images not in fetched list
            const combinedImages = [
              ...fetchedImages, // All fetched images (newest first)
              ...allImages.filter(img => !fetchedImageFilenames.has(getFilename(img))) // Static images not yet fetched
            ]
            
            setModalImages(combinedImages)
          } else {
            // Fallback to static images if fetch fails or returns unexpected format
            setModalImages(allImages)
          }
        })
        .catch(err => {
          console.error('Error fetching gallery images:', err)
          // Fallback to static images on error
          setModalImages(allImages)
        })
        .finally(() => {
          setIsLoadingModalImages(false)
        })
    }
  }, [isModalOpen])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      // Save current scroll position
      const scrollY = window.scrollY
      // Disable body scroll
      document.body.style.position = 'fixed'
      document.body.style.top = `-${scrollY}px`
      document.body.style.width = '100%'
      document.body.style.overflow = 'hidden'
      
      return () => {
        // Restore body scroll
        document.body.style.position = ''
        document.body.style.top = ''
        document.body.style.width = ''
        document.body.style.overflow = ''
        // Restore scroll position
        window.scrollTo(0, scrollY)
      }
    }
  }, [isModalOpen])

  const scatteredImage = shuffledImages[scatteredImageIndex % shuffledImages.length]

  return (
    <section
      id="gallery"
      className="border-t border-slate-800/60 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              Gallery
            </h2>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-brand-primary sm:text-3xl">
              Recent projects around George &amp; the Garden Route.
            </p>
            <p className="mt-3 text-sm text-slate-300 sm:text-[0.95rem]">
              A few examples of the type of residential and commercial work we complete.
            </p>
          </div>
        </div>

        <div className="relative mt-10">
          {/* Scattered work-in-progress image */}
          <div className="pointer-events-none absolute -left-32 top-12 z-0 hidden lg:block">
            <div className="relative rotate-[-10deg] transform-gpu">
              <div className="h-40 w-56 overflow-hidden rounded-lg border-2 border-white/20 bg-gradient-to-br from-slate-800 to-slate-900 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
                <img 
                  src={scatteredImage} 
                  alt="Gallery painting work" 
                  className={`h-full w-full object-cover transition-opacity duration-500 ${scatteredIsFading ? 'opacity-0' : 'opacity-80'}`}
                  style={{ transitionDuration: `${FADE_DURATION}ms` }}
                  loading="eager"
                />
              </div>
              <div className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-brand-primary/60 shadow-[0_0_10px_rgba(95,214,249,0.6)]" />
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Array.from({ length: GRID_SIZE }).map((_, blockIndex) => {
              const currentImage = shuffledImages[imageIndices[blockIndex] % shuffledImages.length]
              return (
                <div
                  key={blockIndex}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 shadow-[0_26px_90px_rgba(15,23,42,1)] transition hover:-translate-y-1 hover:shadow-[0_34px_120px_rgba(15,23,42,1)]"
                >
                  <img
                    src={currentImage}
                    alt={`Gallery project ${blockIndex + 1}`}
                    className={`h-full w-full object-cover transition-all group-hover:scale-105 ${isFading ? 'opacity-0' : 'opacity-100'}`}
                    style={{ transitionDuration: `${FADE_DURATION}ms` }}
                    loading={blockIndex < 4 ? "eager" : "lazy"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              )
            })}
          </div>

          {/* Gallery Button */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setIsModalOpen(true)}
              className="cursor-pointer group relative inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_14px_45px_rgba(95,214,249,0.4)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_60px_rgba(95,214,249,0.6)] hover:brightness-110"
            >
              <span>Gallery</span>
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto px-6 py-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-6 top-6 z-10 rounded-full bg-slate-800/90 p-2 text-slate-300 transition hover:bg-slate-700 hover:text-white"
              aria-label="Close modal"
            >
              <svg
                className="h-6 w-6"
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

            {/* Modal Title */}
            <h3 className="mb-8 text-center text-2xl font-semibold tracking-tight text-brand-primary sm:text-3xl">
              Gallery
            </h3>

            {/* Gallery Grid */}
            {isLoadingModalImages ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-slate-400">Loading gallery...</div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {modalImages.length > 0 ? (
                  modalImages.map((image, index) => (
                    <div
                      key={`${image}-${index}`}
                      className="group relative aspect-square overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 shadow-[0_26px_90px_rgba(15,23,42,1)] transition hover:-translate-y-1 hover:shadow-[0_34px_120px_rgba(15,23,42,1)]"
                    >
                      <img
                        src={image}
                        alt={`Gallery image ${index + 1}`}
                        className="h-full w-full object-cover transition-all group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                  ))
                ) : (
                  allImages.map((image, index) => (
                    <div
                      key={index}
                      className="group relative aspect-square overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 shadow-[0_26px_90px_rgba(15,23,42,1)] transition hover:-translate-y-1 hover:shadow-[0_34px_120px_rgba(15,23,42,1)]"
                    >
                      <img
                        src={image}
                        alt={`Gallery image ${index + 1}`}
                        className="h-full w-full object-cover transition-all group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery


