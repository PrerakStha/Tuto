import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { validateNewUser } from "../utils/validators.js";
import { publicUser } from "../utils/userView.js";
import {
  avatarPublicPath,
  deleteLocalFile,
  deleteStoredFile,
} from "../utils/fileHelpers.js";
import Availability from "../models/Availability.js";

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
}

function reject(req, res, status, message) {
  if (req.file) deleteLocalFile(req.file.path);
  return res.status(status).json({ message });
}

// POST /api/auth/register  (multipart/form-data, avatar is required)
export async function registerUser(req, res) {
  try {
    const { name, email, password, role } = req.body;

    const error = validateNewUser({ name, email, password });
    if (error) return reject(req, res, 400, error);

    // admins can't self-register
    if (role && !["student", "tutor"].includes(role)) {
      return reject(req, res, 400, "Role must be student or tutor");
    }

    // students and tutors must have a profile picture
    if (!req.file) {
      return reject(req, res, 400, "Profile picture is required");
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return reject(req, res, 409, "Email is already registered");
    }

    const user = await User.create({
      name: name.trim(),
      email,
      password,
      role: role || "student",
      avatar: avatarPublicPath(req.file.filename),
    });

    res.status(201).json({ token: signToken(user), user: publicUser(user) });
  } catch (err) {
    console.error(err);
    reject(req, res, 500, "Server error");
  }
}

export async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    if (typeof email !== "string" || typeof password !== "string") {
      return res
        .status(400)
        .json({ message: "Email and password must be text" });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select(
      "+password",
    );

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: "Your account has been suspended" });
    }

    res.json({ token: signToken(user), user: publicUser(user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

export function getMe(req, res) {
  res.json({ user: publicUser(req.user) });
}

// PUT /api/auth/profile  (multipart/form-data: name, optional avatar)
export async function updateProfile(req, res) {
  try {
    const { name } = req.body;

    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      name.trim().length > 50
    ) {
      return reject(req, res, 400, "Name must be between 2 and 50 characters");
    }

    const oldAvatar = req.user.avatar;

    req.user.name = name.trim();
    if (req.file) req.user.avatar = avatarPublicPath(req.file.filename);
    await req.user.save();
    if (req.file) deleteStoredFile(oldAvatar);

    res.json({ user: publicUser(req.user) });
  } catch (err) {
    console.error(err);
    reject(req, res, 500, "Server error");
  }
}

// DELETE /api/auth/avatar  (admin only: admins may have no picture)
export async function removeAvatar(req, res) {
  try {
    const oldAvatar = req.user.avatar;

    req.user.avatar = "";
    await req.user.save();
    deleteStoredFile(oldAvatar);

    res.json({ user: publicUser(req.user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// DELETE /api/auth/account  (body: { password }) - users delete their own account
export async function deleteAccount(req, res) {
  try {
    const { password } = req.body;

    if (!password || typeof password !== "string") {
      return res
        .status(400)
        .json({ message: "Enter your password to delete your account" });
    }

    // the last admin could lock everyone out, so admins are managed elsewhere
    if (req.user.role === "admin") {
      return res
        .status(403)
        .json({ message: "Admin accounts cannot be deleted here" });
    }

    // req.user has no password loaded, so fetch it
    const user = await User.findById(req.user._id).select("+password");
    if (!(await user.comparePassword(password))) {
      return res.status(400).json({ message: "Password is incorrect" });
    }

    // remove what belongs to this user
    await Availability.deleteMany({ tutor: user._id });
    deleteStoredFile(user.avatar);
    await user.deleteOne();

    res.json({ message: "Your account has been deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}