/* Image utilities */
import Jimp from 'jimp';

export async function resizeImage(imagePath: string, width: number, height: number): Promise<Buffer> {
  try {
    const image = await Jimp.read(imagePath);
    return await image.resize(width, height).getBufferAsync(Jimp.MIME_JPEG);
  } catch (error) {
    console.error('Error resizing image:', error);
    throw new Error('Image processing failed');
  }
}