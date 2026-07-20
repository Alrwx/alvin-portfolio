/**
 * Dynamically loads all images from src/app/assets/slideshow.
 * Add or remove images in that folder and rebuild — no code changes needed.
 * Captions are looked up by filename from slideshow-captions.ts.
 */
import { slideshowCaptions } from './slideshow-captions'

// eslint-disable-next-line @typescript-eslint/no-require-imports
const context = require.context('../assets/slideshow', false, /\.(jpeg|jpg|png|gif|webp)$/i)
const keys = context.keys().sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))

export interface SlideshowImage {
  src: { src: string; height: number; width: number }
  caption: string
}

export const slideshowImages: SlideshowImage[] = keys.map((key) => ({
  src: context(key).default,
  caption: slideshowCaptions[key.replace(/^\.\//, '')] ?? '',
}))
