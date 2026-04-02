import os from "os";

export default function getLocalIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === "IPv4" && !iface.internal) {
        if (iface.address.startsWith("192.168")) {
          return iface.address;
        }

        if (iface.address.startsWith("10.")) {
          return iface.address;
        }
      }
    }
  }
  return "127.0.0.1"; // Fallback
}
