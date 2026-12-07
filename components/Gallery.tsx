'use client'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { GalleryPhoto } from '@/lib/content'

// Black & white photo grid with a simple lightbox.
export default function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % photos.length))
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + photos.length) % photos.length))
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, photos.length])

  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        {photos.map((p, i) => (
          <button key={p.id} onClick={() => setOpen(i)} className={`relative overflow-hidden bg-ink ${photos.length % 2 === 1 && i === photos.length - 1 ? 'col-span-2 aspect-[4/3]' : i % 3 === 0 ? 'aspect-[4/5]' : 'aspect-square'}`} aria-label={`Open photo: ${p.marathon ?? 'Marathon'} ${p.year ?? ''}`}>
            <Image src={p.image_url} alt={p.caption ?? 'Marathon photo'} fill sizes="(max-width:768px) 50vw, 400px" className="object-cover transition-transform duration-500 hover:scale-105" />
            <span className="mono absolute bottom-0 left-0 bg-black px-2 py-1 text-[10px] text-lime">{p.marathon} {p.year}</span>
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setOpen(null)}>
          <button className="absolute right-4 top-4 text-3xl text-white" aria-label="Close" onClick={() => setOpen(null)}>×</button>
          <div className="relative h-[80vh] w-full max-w-xl" onClick={(e) => e.stopPropagation()}>
            <Image src={photos[open].image_url} alt={photos[open].caption ?? ''} fill sizes="100vw" className="object-contain" />
          </div>
          <p className="mono absolute bottom-6 text-[11px] text-white/70">{photos[open].marathon} {photos[open].year} · {open + 1}/{photos.length}</p>
          <button className="absolute left-2 top-1/2 p-3 text-3xl text-white" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + photos.length) % photos.length) }}>‹</button>
          <button className="absolute right-2 top-1/2 p-3 text-3xl text-white" aria-label="Next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % photos.length) }}>›</button>
        </div>
      )}
    </>
  )
}
