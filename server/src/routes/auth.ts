import { Router, type Request, type Response } from "express";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";

const router = Router();

// In-memory stores
const userStore = new Map<string, { name: string; passwordHash: string }>();
const otpStore = new Map<string, { otp: string; expiresAt: number }>();

const sendOtpEmail = async (email: string) => {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore.set(email, { otp, expiresAt: Date.now() + 5 * 60 * 1000 });

  // If SMTP not configured, print OTP to console as fallback
  if (
    !smtpUser ||
    !smtpPass ||
    smtpUser === "your_email@gmail.com" ||
    smtpPass === "your_16_char_app_password"
  ) {
    console.log(`\n📧 [DEV MODE] OTP for ${email}: \x1b[33m${otp}\x1b[0m  (SMTP not configured)\n`);
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: smtpUser, pass: smtpPass },
  });

  await transporter.sendMail({
    from: `"Expense Tracker" <${smtpUser}>`,
    to: email,
    subject: "Your OTP Code — Expense Tracker",
    html: `
      <div style="font-family:sans-serif;max-width:400px;margin:auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px">
        <h2 style="color:#4f46e5;margin-bottom:8px">💰 Expense Tracker</h2>
        <p style="color:#374151">Your one-time password is:</p>
        <div style="font-size:32px;font-weight:bold;letter-spacing:8px;color:#111827;margin:16px 0">${otp}</div>
        <p style="color:#6b7280;font-size:13px">This OTP expires in <strong>5 minutes</strong>. Do not share it with anyone.</p>
      </div>
    `,
  });
};

// POST /api/auth/signup
router.post("/signup", async (req: Request, res: Response) => {
  const { name, email, password } = req.body as {
    name: string;
    email: string;
    password: string;
  };

  if (!name || !email || !password) {
    res.status(400).json({ message: "Name, email and password are required" });
    return;
  }
  if (userStore.has(email)) {
    res.status(409).json({ message: "Email already registered. Please sign in." });
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  userStore.set(email, { name, passwordHash });

  try {
    await sendOtpEmail(email);
    res.json({ message: "Account created. OTP sent to your email." });
  } catch (err) {
    console.error("[signup] sendMail error:", err);
    userStore.delete(email); // rollback
    res.status(500).json({ message: "Failed to send OTP email" });
  }
});

// POST /api/auth/signin
router.post("/signin", async (req: Request, res: Response) => {
  const { email, password } = req.body as { email: string; password: string };

  if (!email || !password) {
    res.status(400).json({ message: "Email and password are required" });
    return;
  }

  const user = userStore.get(email);
  if (!user) {
    res.status(404).json({ message: "No account found. Please sign up first." });
    return;
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    res.status(401).json({ message: "Incorrect password" });
    return;
  }

  try {
    await sendOtpEmail(email);
    res.json({ message: "OTP sent to your email." });
  } catch (err) {
    console.error("[signin] sendMail error:", err);
    res.status(500).json({ message: "Failed to send OTP email" });
  }
});

// POST /api/auth/verify-otp
router.post("/verify-otp", (req: Request, res: Response) => {
  const { email, otp } = req.body as { email: string; otp: string };
  const record = otpStore.get(email);

  if (!record) {
    res.status(400).json({ message: "No OTP found for this email" });
    return;
  }
  if (Date.now() > record.expiresAt) {
    otpStore.delete(email);
    res.status(400).json({ message: "OTP has expired" });
    return;
  }
  if (record.otp !== otp) {
    res.status(400).json({ message: "Invalid OTP" });
    return;
  }

  otpStore.delete(email);
  const user = userStore.get(email);
  res.json({ message: "OTP verified successfully", name: user?.name ?? "" });
});

export default router;
