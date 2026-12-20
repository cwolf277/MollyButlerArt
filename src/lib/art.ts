import type { ImageMetadata } from 'astro';

// Every image in /artwork, keyed by file name.
const files = import.meta.glob<{ default: ImageMetadata }>('/artwork/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
});

const byName = new Map(Object.entries(files).map(([path, mod]) => [path.split('/').pop()!, mod.default]));

export function art(file: string): ImageMetadata {
  const img = byName.get(file);
  if (!img) {
    throw new Error(
      `Can't find "${file}" in the /artwork folder. Check the file name in src/data/content.ts matches exactly.`,
    );
  }
  return img;
}
