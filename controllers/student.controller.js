const Student = require('../models/student.models')
const ErrorResponse = require('../utils/errorResponse')
const asyncHandler = require('../middlewares/async')

// @desc  Get all students info
// @route GET /api/v1/students
// @access  Public

exports.getAllStudents = asyncHandler(async (req, res, next) => {
    const students = await Student.find()

    res.status(200).json({
        success:true,
        data: students
    })
})


// @desc  Get one student's info by id
// @route GET /api/v1/students/:id
// @access  Public

exports.getOneStudent = asyncHandler(async (req, res, next) => {
    const student = await Student.findById(req.params.id)

    res.status(200).json({
        success:true,
        data: student
    })
})


// @desc  Create new student
// @route  POST /api/v1/students
// @access  Public

exports.createNewStudent = asyncHandler(async (req, res, next) => {
    const newStudent = await Student.create({
        firstname: req.body.firstname,
        lastname: req.body.lastname,
        age: req.body.age,
        phone: req.body.phone,
        from: req.body.from,
        course: req.body.course
    })

    res.status(200).json({
        success:true,
        data: newStudent
    })
})



// @desc  Update student by id
// @route  PUT /api/v1/students/:id
// @access  Public

exports.updateStudent = asyncHandler(async (req, res, next) => {
    const student = await Student.findById(req.params.id)

    const reqBodyData = {
        firstname: req.body.firstname || student.firstname,
        lastname: req.body.lastname || student.lastname,
        age: req.body.age || student.age,
        phone: req.body.phone || student.phone,
        from: req.body.from || student.from,
        course: req.body.course || student.course
    }

    await Student.findByIdAndUpdate(req.params.id, reqBodyData, {new:true})

    res.status(200).json({
        success:true,
        data: reqBodyData
    })
})


// @desc  Delete  a student by id
// @route DELETE /api/v1/students/:id
// @access  Public

exports.deleteStudent = asyncHandler(async (req, res, next) => {
     await Student.findByIdAndDelete(req.params.id)

    res.status(200).json({
        success:true,
        message: "Deleted successfully!" 
    })
})
