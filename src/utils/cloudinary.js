const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

/**
 * Returns a Cloudinary image URL from a Firestore record.
 * Supported fields: cloudinaryUrl, imageUrl, imagePath, image, photoURL,
 * cloudinaryPublicId, publicId.
 */
export const getCloudinaryImageUrl = (record) => {
  const directUrl = record?.cloudinaryUrl || record?.imageUrl || record?.imagePath || record?.photoURL || record?.image;

  if (typeof directUrl === 'string' && /^https?:\/\//i.test(directUrl)) {
    return directUrl;
  }

  const publicId = record?.cloudinaryPublicId || record?.publicId || directUrl;
  if (!cloudName || !publicId) return null;

  const encodedPublicId = String(publicId)
    .split('/')
    .map(encodeURIComponent)
    .join('/');

  return `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_auto,w_900,c_fill/${encodedPublicId}`;
};
