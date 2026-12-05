
import crypto from "crypto";

const generateResetToken = () => {
  // Generate a random token
  const resetToken = crypto.randomBytes(32).toString("hex");

  // Hash the token before storing it
  const hashedToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  return {
    resetToken,
    hashedToken
  };
};

export default generateResetToken;
