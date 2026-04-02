import fetchUploadedFiles from "../../utils/fetchUploadedFiles.js";
import generateQRCode from "../../utils/generateQRCode.js";
import getLocalIp from "../../utils/getLocalIP.js";
export default async function dashboardHandler(req, res) {
  const IP = getLocalIp();
  const files = await fetchUploadedFiles();
  const qrUrl = `http://${IP}:${3000}/api/v1/send-files`;

  try {
    const qrCode = await generateQRCode(qrUrl);

    return res.render("pages/dashboard", { qr: qrCode, files });
  } catch (error) {
    return res.status(500).send("Internal issue");
  }
}
