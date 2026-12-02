export function pathToToolKey(path: string): string {
  const normalized = path.replace(/^\/+|\/+$/g, '');
  if (!normalized) return 'home';
  const parts = normalized.split(/[^a-zA-Z0-9]+/).filter(Boolean);
  return parts
    .map((part, idx) =>
      idx === 0
        ? part.toLowerCase()
        : part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
    )
    .join('');
}

export const NAV_CATEGORY_KEYS: Record<string, string> = {
  'Video & Audio': 'categories.videoAudio',
  'Image Tools': 'categories.imageTools',
  'PDF Tools': 'categories.pdfTools',
  'Dev Tools': 'categories.devTools',
  'Archive & ZIP Tools': 'categories.archiveZipTools',
  'ORGANIZE ZIP': 'zipHeaders.organizeZip',
  'ZIP SECURITY': 'zipHeaders.zipSecurity',
  'CONVERT TO ZIP': 'zipHeaders.convertToZip',
  'CONVERT FROM ZIP': 'zipHeaders.convertFromZip',
};

export const FOOTER_LINK_KEYS: Record<string, string> = {
  '/privacy': 'legal.privacy',
  '/terms': 'legal.terms',
  '/about': 'legal.about',
  '/contact': 'legal.contact',
  '/file-privacy-security': 'legal.filePrivacySecurity',
  '/pdf-tools': 'categories.pdfTools',
  '/image-tools': 'categories.imageTools',
  '/video-tools': 'categories.videoTools',
  '/archive-tools': 'categories.archiveTools',
  '/sitemap': 'categories.allTools',
};
