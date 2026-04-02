import QRCode from "qrcode";
export default async function generateQRCode(qrUrl) {
  try {
    const qrCodeDataURL = await QRCode.toDataURL(qrUrl);
    return qrCodeDataURL;
  } catch (error) {
    console.log(error);
  }
}
