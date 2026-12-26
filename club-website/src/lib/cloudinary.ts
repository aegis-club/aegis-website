// The Decipher photos were saved with blurred bands above and below. Keep the middle only.
const TRIM = 'c_crop,g_center,h_0.56,w_1.0/';

/** Ask Cloudinary for a resized image in the best format the browser supports. */
export const photo = (url: string, transform: string, quality = 'q_auto') =>
  url.replace('/upload/', `/upload/${url.includes('/decipher/part_1/') ? TRIM : ''}${transform},f_auto,${quality}/`);
