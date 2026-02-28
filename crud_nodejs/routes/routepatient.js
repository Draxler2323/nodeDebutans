 

const  controllerPatient= require('../controllers/ControllerPatient')
const router = require('express').Router()


router.get('/' ,controllerPatient.getPatient) 
router.get('/:id' ,controllerPatient.getPatientById)
router.post('/create',controllerPatient.createPatient)
router.put('/edit/:id',controllerPatient.edit)
router.delete('/:id',controllerPatient.deletePatient)

module.exports  = router