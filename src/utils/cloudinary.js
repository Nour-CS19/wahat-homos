// The cloud name is public Cloudinary configuration. Keep a fallback so the
// GitHub Pages build still resolves imagePath/publicId when .env is unavailable.
const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'keps3rgh';

/**
 * Returns a Cloudinary image URL from a Firestore record.
 * Supported fields: cloudinaryUrl, imageUrl, imagePath, image, photoURL,
 * cloudinaryPublicId, publicId.
 */
export const getCloudinaryImageUrl = (record) => {
  const directUrl = [
    record?.cloudinaryUrl,
    record?.cloudinary_url,
    record?.imageUrl,
    record?.image_url,
    record?.imagePath,
    record?.photoURL,
    record?.downloadURL,
    record?.downloadUrl,
    record?.url,
    record?.image,
  ].find((value) => typeof value === 'string' && value.trim());

  if (typeof directUrl === 'string' && /^https?:\/\//i.test(directUrl)) {
    return directUrl.trim();
  }

  const publicId = record?.cloudinaryPublicId || record?.publicId || record?.public_id || directUrl;
  if (!cloudName || !publicId) return null;

  const encodedPublicId = String(publicId)
    .trim()
    .split('/')
    .map(encodeURIComponent)
    .join('/');

  return `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_auto,w_900,c_fill/${encodedPublicId}`;
};
