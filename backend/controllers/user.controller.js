import User from "../models/user.model.js";
import { generateToken } from "../utils/generateToken.js";
import bcrypt from "bcryptjs";
import { asyncHandler } from "../middlewares/errorMiddleware.js";
import { sendEmail } from "../utils/email.js";
import { getOTPhtml, generateOpt } from "../utils/Opt.js";
import userOpt from "../models/opt.model.js";

/*
@name    registerUser
@desc    Create a new user
@access  Public
*/
export const registerUser = asyncHandler(async (req, res) => {
  const { email, password, firstName, lastName, Company, role } = req.body;

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400).json({ message: "User already exists" });
  }

  if (password.length < 8) {
    res
      .status(400)
      .json({ message: "Password must be at least 8 characters long" });
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const Opt = generateOpt();
  const htmlotp = getOTPhtml(Opt, firstName);

  await userOpt.create({ email, otp: Opt });

  sendEmail(
    email,
    "Registration successful",
    "You have successfully registered!",
    htmlotp,
  );

  const user = await User.create({
    email,
    password: hashedPassword,
    firstName,
    lastName,
    Company,
    role,
    isverified: false,
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({ message: "Invalid user data" });
  }
});

/*
@name    loginUser
@desc    The user logs in
@access  Public
*/
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user.isverified) {
    res.status(401).json({ message: "User is not verified" });
  }

  if (!user) {
    res.status(401).json({ message: "Invalid email or password" });
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password);

  if (!isPasswordCorrect) {
    res.status(401).json({ message: "Invalid email or password" });
  }

  const token = generateToken(user._id);

  // cookie set
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  res.status(200).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    message: "Login successful",
  });
});

/*
@name    getUserProfile
@desc    we can get the user profile from the database
@access  Private
*/
export const getUserProfile = asyncHandler(async (req, res) => {
  const user = req.user.id;

  const userProfile = await User.findById(user).select("-password");

  res
    .status(200)
    .json(userProfile, { message: "User profile fetched successfully" });
});

/*
@name    Opt-verify
@desc    The user will verify the OTP
@access  private
*/
export const optVerify = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  const user = await userOpt.findOne({ email });

  if (user) {
    if (user.otp === otp) {
      res.status(200).json({ message: "OTP verified successfully" });
    } else {
      res.status(400).json({ message: "Invalid OTP" });
    }
  }

  await User.findOneAndUpdate({ email }, { isverified: true });

  await userOpt.deleteOne({ email });

  res.status(400).json({ message: "User not found" });
});

/*
@name    logoutUser
@desc    The user logs out
@access  Public
*/
export const logoutUser = asyncHandler(async (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 0,
  });

  res.status(200).json({ message: "Logout successful" });
});

/*
@name Update User Profile
@desc    we can update the user profile from the database
@access  Private
*/

export const updateUserProfile = asyncHandler(async (req, res) => {
  const user = req.user.id;

  if (!user) {
    res.status(400).json({ message: "User not found" });
  }

  const { firstName, lastName, bio, socialLinks } = req.body;

  if (!firstName || !lastName || !bio || !socialLinks) {
    res.status(400).json({ message: "All fields are required" });
  }

  const updatedUser = await User.findByIdAndUpdate(
    user,
    {
      firstName,
      lastName,
      bio,
      socialLinks,
    },
    { new: true },
  );

  res.status(200).json({
    _id: updatedUser._id,
    name: updatedUser.name,
    bio: updatedUser.bio,
    socialLinks: updatedUser.socialLinks,
    message: "User profile updated successfully",
  });
});
