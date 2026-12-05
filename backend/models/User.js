
import mongoose from "mongoose";

// Create User Schema
const userSchema = new mongoose.Schema(
  {
    // User's full name
    name: {
      type: String,
      required: true,
      trim: true
    },

    // User's email address
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    // User's hashed password
    password: {
      type: String,
      required: true,
      select: false
    },

    // Email verification
    isVerified: {
      type: Boolean,
      default: false
    },

    verificationToken: {
      type: String,
      default: undefined,
      select: false
    },

    verificationTokenExpires: {
      type: Date,
      default: undefined,
      select: false
    },

    // Password reset
    resetPasswordToken: {
      type: String,
      default: undefined,
      select: false
    },

    resetPasswordExpires: {
      type: Date,
      default: undefined,
      select: false
    }
  },
  {
    timestamps: true
  }
);

// Create User Model
const User = mongoose.model("User", userSchema);

export default User;
