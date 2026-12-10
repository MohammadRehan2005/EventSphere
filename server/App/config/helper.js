require("dotenv").config();

const toList = (value) => {
  if (!value) return [];
  const items = Array.isArray(value) ? value : String(value).split(",");
  return items
    .map((v) => (typeof v === "string" ? v.trim() : v?.address || v?.email))
    .filter(Boolean)
    .map((email) => ({ email }));
};

const transporter = {
  async sendMail({ to, subject, html, text }, callback) {
    try {
      if (!process.env.BREVO_API_KEY || !process.env.SENDER_EMAIL) {
        throw new Error("BREVO_API_KEY or SENDER_EMAIL is not set");
      }

      const body = {
        sender: { name: "EventSphere", email: process.env.SENDER_EMAIL },
        to: toList(to),
        subject,
      };
      if (html) body.htmlContent = html;
      else body.textContent = text || "";

      const res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(`Brevo error ${res.status}: ${JSON.stringify(data)}`);

      if (callback) return callback(null, data);
      return data;
    } catch (err) {
      console.error("Email send failed:", err.message);
      if (callback) return callback(err);
      throw err;
    }
  },

  // In case any code calls transporter.verify()
  async verify() {
    return true;
  },
};

module.exports = { transporter };