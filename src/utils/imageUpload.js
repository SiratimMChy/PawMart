/**
 * Compresses an image File into a lightweight JPEG data URL using an offscreen canvas.
 */
export const compressImageToDataUrl = (file, maxDimension = 640, quality = 0.78) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

/**
 * Processes an attached image file: uploads to ImgBB if VITE_IMGBB_API_KEY is configured,
 * otherwise returns a compressed JPEG data URL.
 */
export const processAttachedImage = async (file, options = {}) => {
  const { maxDimension = 640, quality = 0.78 } = options;
  const dataUrl = await compressImageToDataUrl(file, maxDimension, quality);

  const imgbbKey = import.meta.env.VITE_IMGBB_API_KEY;
  if (imgbbKey) {
    try {
      const base64 = dataUrl.split(',')[1];
      const body = new FormData();
      body.append('image', base64);
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbKey}`, {
        method: 'POST',
        body,
      });
      const json = await res.json();
      if (json?.success && json?.data?.url) {
        return json.data.url;
      }
    } catch {
      // Fallback to compressed data URL if upload fails
    }
  }

  return dataUrl;
};
