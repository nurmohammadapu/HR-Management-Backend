import { Router } from 'express';
import { AttendanceController } from './attendance.controller';
import authenticate from '../../middlewares/authenticate';
import validateData from '../../middlewares/validateData';
import { createAttendanceSchema, updateAttendanceSchema } from './attendance.validation';

const router = Router();

// All attendance routes require authentication
router.use(authenticate);

router.get('/', AttendanceController.getAllAttendance);
router.get('/:id', AttendanceController.getAttendanceById);

router.post(
  '/',
  validateData(createAttendanceSchema),
  AttendanceController.createOrUpdateAttendance
);

router.put(
  '/:id',
  validateData(updateAttendanceSchema),
  AttendanceController.updateAttendance
);

router.delete('/:id', AttendanceController.deleteAttendance);

export const AttendanceRouter = router;
