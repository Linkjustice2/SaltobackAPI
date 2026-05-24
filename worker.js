export default {
  async fetch(request) {
    const WEBHOOK_URL = "https://discord.com/api/webhooks/1507965056816513167/AgfaSs-gZXH86NSEPmJoF_pblLTjyBz6FqILY0l2lL6P1gFtGC_W-aemAdK3S4Ns6FFz";

    const ip =
      request.headers.get("CF-Connecting-IP") || "Unknown";

    const userAgent =
      request.headers.get("User-Agent") || "Unknown";

    const country =
      request.headers.get("CF-IPCountry") || "Unknown";

    const timestamp = new Date().toISOString();

    const message = {
      content:
        `👤 **New Visitor**\n` +
        `🌐 IP: \`${ip}\`\n` +
        `🏳️ Country: \`${country}\`\n` +
        `🖥️ User Agent: \`${userAgent}\`\n` +
        `⏰ Time: \`${timestamp}\``
    };

    await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(message)
    });

    return new Response("OK", {
      headers: {
        "Content-Type": "text/plain"
      }
    });
  }
};