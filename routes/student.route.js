const {Router} = require('express')
const router = Router()
const {getAllStudents, getOneStudent, createNewStudent, updateStudent, deleteStudent} = require('../controllers/student.controller')

router.get('/', getAllStudents)
router.get('/:id', getOneStudent)
router.post('/', createNewStudent)
router.put('/:id', updateStudent)
router.delete('/:id', deleteStudent)

module.exports = router