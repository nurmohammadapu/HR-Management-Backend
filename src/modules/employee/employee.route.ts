import { Router } from 'express';
import { EmployeeController } from './employee.controller';
import authenticate from '../../middlewares/authenticate';
import validateData from '../../middlewares/validateData';
import { createEmployeeSchema, updateEmployeeSchema } from './employee.validation';
import { upload } from '../../middlewares/upload';

const router = Router();

// All employee routes require authentication
router.use(authenticate);

router.get('/', EmployeeController.getAllEmployees);
router.get('/:id', EmployeeController.getEmployeeById);

router.post(
  '/',
  upload.single('photo'),
  validateData(createEmployeeSchema),
  EmployeeController.createEmployee
);

router.put(
  '/:id',
  upload.single('photo'),
  validateData(updateEmployeeSchema),
  EmployeeController.updateEmployee
);

router.delete('/:id', EmployeeController.deleteEmployee);

export const EmployeeRouter = router;
