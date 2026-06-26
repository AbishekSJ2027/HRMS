import Student from "../model/student.model.js";


export const createStudent = async (req, res) => {
  try {
    const {
      admissionNo,
      firstName,
      lastName,
      gender,
      dob,
      email,
      phone,
      fatherName,
      motherName,
      parentPhone,
      address,
      bloodGroup,
      admissionDate,
      profileImage,
      status,
    } = req.body;

    const existingStudent = await Student.findOne({
      $or: [
        { admissionNo },
        { email }
      ],
    });

    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: "Student already exists",
      });
    }

    const student = await Student.create({
      admissionNo,
      firstName,
      lastName,
      gender,
      dob,
      email,
      phone,
      fatherName,
      motherName,
      parentPhone,
      address,
      bloodGroup,
      admissionDate,
      profileImage,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: student,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const getAllStudents = async (req, res) => {
  try {

    const students = await Student.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

