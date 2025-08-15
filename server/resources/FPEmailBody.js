export default function FPEmailBody({ otp, email, CLIENT_ORIGIN }) {
  return `
    <div style="max-width: 600px; margin: auto; padding: 20px; font-family: Arial, sans-serif; background-color: #f7f9fc; border-radius: 10px; border: 1px solid #e0e0e0;">
      <h2 style="color: #2d3748;">Password Reset Request</h2>
      <p style="color: #4a5568;">Hello,</p>
      <p style="color: #4a5568;">
        We received a request to reset your password. Use the following OTP to proceed:
      </p>
      <div style="font-size: 24px; font-weight: bold; margin: 20px 0; color: #3182ce;">
        ${otp}
      </div>
      <p style="color: #4a5568;">This OTP will expire in 10 minutes.</p>
      <a href="${CLIENT_ORIGIN}/fp/otp/${email}"
         style="display: inline-block; padding: 12px 20px; background-color: #3182ce; color: white; border-radius: 6px; text-decoration: none; font-weight: bold; margin-top: 20px;">
        Verify OTP
      </a>
      <p style="font-size: 12px; color: #a0aec0; margin-top: 20px;">If you didn’t request this, you can safely ignore this email.</p>
    </div>
  `;
}
