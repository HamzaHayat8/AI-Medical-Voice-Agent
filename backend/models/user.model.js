import e from "express";
import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    // Steps 1
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters long"],
    },
    // Setps 2
    firstName: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, "Last name is required"],
      trim: true,
    },
    Company: {
      type: String,
      required: false,
      trim: true,
    },
    role: {
      type: String,
      enum: ["UI/UX Designer", "Developer", "Product Manager", "Other"],
      default: "Other",
    },
    isverified: {
      type: Boolean,
      default: false,
    },
      bio: {
        type: String,
        required: false,
        trim: true,
      },
      socialLinks: {
        type: Object,
        required: false,
        trim: true,
      },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

export default User;
