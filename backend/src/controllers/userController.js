import mongoose from "mongoose";
import User from "../models/User.js";
import Availability from "../models/Availability.js";
import { validateNewUser } from "../utils/validators.js";
import { publicUser } from "../utils/userView.js";
import {
  avatarPublicPath,
  deleteLocalFile,
  deleteStoredFile,
} from "../utils/fileHelpers.js";

const ROLES = ["student", "tutor", "admin"];

function reject(req, res, status, message) {
  if (req.file) deleteLocalFile(req.file.path);
  return res.status(status).json({ message });
}

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// READ (list) - GET /api/users?search=&role=
export async function getUsers(req, res) {
  try {
    const { search, role } = req.query;
    const filter = {};

    if (role && ROLES.includes(role)) filter.role = role;
    if (search && typeof search === "string") {
      const pattern = new RegExp(escapeRegex(search.trim()), "i");
      filter.$or = [{ name: pattern }, { email: pattern }];
    }

    const users = await User.find(filter).sort({ createdAt: -1 });
    res.json(users.map(publicUser));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// READ (one) - GET /api/users/:id
export async function getUserById(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid user id" });
    }

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(publicUser(user));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// CREATE - POST /api/users  (multipart; avatar required unless role is admin)
export async function createUser(req, res) {
  try {
    const { name, email, password, role } = req.body;

    const error = validateNewUser({ name, email, password });
    if (error) return reject(req, res, 400, error);

    if (!ROLES.includes(role)) {
      return reject(req, res, 400, "Role must be student, tutor or admin");
    }

    if (role !== "admin" && !req.file) {
      return reject(req, res, 400, "Profile picture is required");
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return reject(req, res, 409, "Email is already registered");

    const user = await User.create({
      name: name.trim(),
      email,
      password,
      role,
      avatar: req.file ? avatarPublicPath(req.file.filename) : "",
    });

    res.status(201).json(publicUser(user));
  } catch (err) {
    console.error(err);
    reject(req, res, 500, "Server error");
  }
}

// UPDATE - PUT /api/users/:id  (name, role, isActive)
export async function updateUser(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid user id" });
    }

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const { name, role, isActive } = req.body;

    if (name !== undefined) {
      if (
        typeof name !== "string" ||
        name.trim().length < 2 ||
        name.trim().length > 50
      ) {
        return res
          .status(400)
          .json({ message: "Name must be between 2 and 50 characters" });
      }
      user.name = name.trim();
    }

    if (role !== undefined) {
      if (!ROLES.includes(role)) {
        return res
          .status(400)
          .json({ message: "Role must be student, tutor or admin" });
      }
      user.role = role;
    }

    if (isActive !== undefined) {
      if (typeof isActive !== "boolean") {
        return res.status(400).json({ message: "isActive must be true or false" });
      }
      user.isActive = isActive;
    }

    // an admin must not lock themselves out
    const isSelf = user._id.toString() === req.user._id.toString();
    if (isSelf && (user.role !== "admin" || !user.isActive)) {
      return res
        .status(400)
        .json({ message: "You cannot remove your own admin access or suspend yourself" });
    }

    await user.save();
    res.json(publicUser(user));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

// DELETE - DELETE /api/users/:id
export async function deleteUser(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid user id" });
    }

    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot delete your own account" });
    }

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // remove what belongs to this user
    await Availability.deleteMany({ tutor: user._id });
    deleteStoredFile(user.avatar);
    await user.deleteOne();

    res.json({ message: "User deleted", user: publicUser(user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}