import Router from 'express'
const router = Router()

import AuthController from '../controllers/authController.js';
import UserController from '../controllers/userController.js';
import verifyToken from '../middleware/authjwt.js';
import VolcanoController from '../controllers/volcanoController.js';
import ResearcherController from '../controllers/researcherController.js';
 
router.post('/register', AuthController.register)
router.post('/login', AuthController.login)
router.get('/users', [verifyToken], UserController.index)
router.get('/users/:id', [verifyToken], UserController.show)
router.put('/users/:id/password', [verifyToken], UserController.updatePassword)
router.delete('/users/:id', [verifyToken], UserController.destroy)

router.get('/volcanoes', VolcanoController.index);
router.get('/volcanoes/:id', VolcanoController.show);
router.post('/volcanoes', VolcanoController.store);
router.put('/volcanoes/:id', VolcanoController.update);
router.delete('/volcanoes/:id', VolcanoController.destroy);

router.get('/researchers', ResearcherController.index);
router.get('/researchers/:id', ResearcherController.show);
router.post('/researchers', ResearcherController.store);
router.put('/researchers/:id', ResearcherController.update);
router.delete('/researchers/:id', ResearcherController.destroy);

export default router
