import QRCode from "qrcode";

export async function generateItemQrDataUrl(itemId: string): Promise<string> {
  const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  const itemUrl = `${baseUrl}/items/${itemId}`;
  return QRCode.toDataURL(itemUrl, { margin: 1, width: 300 });
}
