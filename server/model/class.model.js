import mongoose from "mongoose";

const classSchema = new mongoose.Schema(
  {
    classId: {
      type: String,
      required: true,
    },
    className: {
      type: String,
      required: true,
    },

    section: {
      type: String,
      required: true,
    },

    roomNumber: String,

    academicYear: {
      type: String,
      required: true,
    },

    classTeacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher",
      required: true,
      unique: true,
    },

    students: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
      },
    ],

    strength: {
      type: Number,
      default: 0,
    },

    description: String,
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Class", classSchema);
