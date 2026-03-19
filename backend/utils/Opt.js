export function generateOpt() {
  console.log("wwww");
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function getOTPhtml(otp, firstName) {
  return (
    `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Your Verification Code</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f7ff;">
      <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); overflow: hidden;">
        <tr>
          <td style="padding: 40px 20px; text-align: center; background-color: #4f46e5;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px;">Security Verification</h1>
          </td>
        </tr>
        <tr>
          <td style="padding: 40px 30px; text-align: center;">
            <p style="font-size: 16px; color: #4b5563; line-height: 1.6;">Hello ` +
    firstName +
    `</p>
            <p style="font-size: 16px; color: #4b5563; line-height: 1.6;">Use the following One-Time Password (OTP) to complete your login. This code is valid for 10 minutes.</p>
            
            <div style="margin: 30px 0;">
              <span style="display: inline-block; padding: 12px 30px; font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #4f46e5; border: 2px dashed #4f46e5; border-radius: 4px; background-color: #f0f4ff;">
                ${otp}
              </span>
            </div>
            
            <p style="font-size: 14px; color: #9ca3af; margin-top: 20px;">If you did not request this code, please ignore this email or contact support.</p>
          </td>
        </tr>
        <tr>
          <td style="padding: 20px; text-align: center; background-color: #f9fafb; border-top: 1px solid #e5e7eb;">
            <p style="font-size: 12px; color: #9ca3af; margin: 0;">&copy; ${new Date().getFullYear()} Your Brand Name. All rights reserved.</p>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `
  );
}
