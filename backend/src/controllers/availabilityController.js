import mongoose from "mongoose";
import Availability from "../models/Availability.js";
import {
  isValidDate,
  isValidTime,
  todayString,
} from "../utils/validators.js";

function validateSlotInput({ date, startTime, endTime }) {
  if (!date || !startTime || !endTime) {
    return "Date, start time and end time are required";
  }
  if (!isValidDate(date)) return "Date must be in YYYY-MM-DD format";
  if (!isValidTime(startTime) || !isValidTime(endTime)) {
    return "Times must be in HH:MM format";
  }
  if (endTime <= startTime) return "End time must be after start time";
  if (date < todayString()) return "Date cannot be in the past";
  return null;
}

function hasOverlap(tutorId, date, startTime, endTime, excludeId) {
  const query = {
    tutor: tutorId,
    date,
    startTime: { $lt: endTime },
    endTime: { $gt: startTime },
  };
  if (excludeId) query._id = { $ne: excludeId };
  return Availability.exists(query);
}

function isOwner(slot, user) {
  return slot.tutor.toString() === user._id.toString();
}

export async function createSlot(req, res) {
  try {
    const { date, startTime, endTime } = req.body;

    const error = validateSlotInput(req.body);
    if (error) return res.status(400).json({ message: error });

    if (await hasOverlap(req.user._id, date, startTime, endTime)) {
      return res
        .status(409)
        .json({ message: "This overlaps with another slot you already have" });
    }

    const slot = await Availability.create({
      tutor: req.user._id,
      date,
      startTime,
      endTime,
    });
    res.status(201).json(slot);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

export async function getSlots(req, res) {
  try {
    const { date } = req.query;
    const filter = {};

    if (req.user.role === "tutor") {
      filter.tutor = req.user._id;
      if (date) filter.date = date;
    } else if (req.user.role === "student") {
      filter.isBooked = false;
      filter.date = date ? date : { $gte: todayString() };
    } else if (date) {
      filter.date = date;
    }

    const slots = await Availability.find(filter)
      .populate("tutor", "name avatar") 
      .sort({ date: 1, startTime: 1 });

    res.json(slots);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

export async function getSlotById(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid slot id" });
    }

    const slot = await Availability.findById(req.params.id).populate(
      "tutor",
      "name",
    );
    if (!slot) return res.status(404).json({ message: "Slot not found" });

    if (req.user.role === "tutor" && !isOwner(slot, req.user)) {
      return res.status(403).json({ message: "You do not have permission" });
    }

    res.json(slot);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

export async function updateSlot(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid slot id" });
    }

    const slot = await Availability.findById(req.params.id);
    if (!slot) return res.status(404).json({ message: "Slot not found" });

    if (!isOwner(slot, req.user)) {
      return res.status(403).json({ message: "You can only edit your own slots" });
    }
    if (slot.isBooked) {
      return res.status(400).json({ message: "Booked slots cannot be edited" });
    }

    const updated = {
      date: req.body.date ?? slot.date,
      startTime: req.body.startTime ?? slot.startTime,
      endTime: req.body.endTime ?? slot.endTime,
    };

    const error = validateSlotInput(updated);
    if (error) return res.status(400).json({ message: error });

    if (
      await hasOverlap(
        req.user._id,
        updated.date,
        updated.startTime,
        updated.endTime,
        slot._id,
      )
    ) {
      return res
        .status(409)
        .json({ message: "This overlaps with another slot you already have" });
    }

    slot.date = updated.date;
    slot.startTime = updated.startTime;
    slot.endTime = updated.endTime;
    await slot.save();

    res.json(slot);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}

export async function deleteSlot(req, res) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid slot id" });
    }

    const slot = await Availability.findById(req.params.id);
    if (!slot) return res.status(404).json({ message: "Slot not found" });

    if (req.user.role === "tutor" && !isOwner(slot, req.user)) {
      return res.status(403).json({ message: "You can only delete your own slots" });
    }
    if (slot.isBooked) {
      return res.status(400).json({ message: "Booked slots cannot be deleted" });
    }

    await slot.deleteOne();
    res.json({ message: "Slot deleted", slot });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}