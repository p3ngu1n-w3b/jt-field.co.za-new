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

const GRID_SIZE = 9 // 3x3 grid
const ROTATION_INTERVAL = 8000 // 8 seconds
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
        setImageIndices(prev => {
          const next = prev.map((index) => (index + 1) % shuffledImages.length)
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

          <div className="relative z-10 grid grid-cols-3 gap-4">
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
                    loading={blockIndex < 3 ? "eager" : "lazy"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery


