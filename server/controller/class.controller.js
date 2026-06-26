import Class from "../model/class.model.js";
import Teacher from "../model/teacher.model.js";
import Student from "../model/student.model.js";


export const createClass = async (req, res) => {
  try {
    const {
      className,
      section,
      roomNumber,
      academicYear,
      classTeacher,
      description,
    } = req.body;


    const existingClass = await Class.findOne({
      className,
      section,
      academicYear,
    });

    if (existingClass) {
      return res.status(400).json({
        success: false,
        message: "Class already exists",
      });
    }

    const lastClass = await Class.findOne().sort({ createdAt: -1 });

    let classId = "CLS001";

    if (lastClass && lastClass.classId) {
      const lastNumber = parseInt(lastClass.classId.replace("CLS", ""));
      classId = 'CLS${String(lastNumber + 1).padStart(3, "0")}';
    }


    const data = await Class.create({
      classId,
      className,
      section,
      roomNumber,
      academicYear,
      classTeacher,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Class created successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const getAllClasses = async (req, res) => {
  try {
    const classes = await Class.find()
      .populate("classTeacher", "firstName lastName employeeId subject")
      .populate("students", "firstName lastName admissionNo");

    res.status(200).json({
      success: true,
      count: classes.length,
      data: classes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const getClassById = async (req, res) => {
  try {
    const data = await Class.findById(req.params.id)
      .populate("classTeacher")
      .populate("students");

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Class not found",
      });
    }

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const updateClass = async (req, res) => {
  try {
    const data = await Class.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Class not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Class updated successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const deleteClass = async (req, res) => {
  try {
    const data = await Class.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Class not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Class deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const assignTeacher = async (req, res) => {
  try {
    const { classId } = req.params;
    const { teacherId } = req.body;

    const teacher = await Teacher.findById(teacherId);

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found",
      });
    }

    const updatedClass = await Class.findByIdAndUpdate(
      classId,
      {
        classTeacher: teacherId,
      },
      {
        new: true,
      }
    ).populate("classTeacher");

    res.status(200).json({
      success: true,
      message: "Teacher assigned successfully",
      data: updatedClass,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const addStudent = async (req, res) => {
  try {
    const { classId } = req.params;
    const { studentId } = req.body;

    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    const updatedClass = await Class.findByIdAndUpdate(
      classId,
      {
        $addToSet: {
          students: studentId,
        },
      },
      {
        new: true,
      }
    ).populate("students");

    updatedClass.strength = updatedClass.students.length;
    await updatedClass.save();

    res.status(200).json({
      success: true,
      message: "Student added successfully",
      data: updatedClass,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const removeStudent = async (req, res) => {
  try {
    const { classId, studentId } = req.params;

    const updatedClass = await Class.findByIdAndUpdate(
      classId,
      {
        $pull: {
          students: studentId,
        },
      },
      {
        new: true,
      }
    ).populate("students");

    updatedClass.strength = updatedClass.students.length;
    await updatedClass.save();

    res.status(200).json({
      success: true,
      message: "Student removed successfully",
      data: updatedClass,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};