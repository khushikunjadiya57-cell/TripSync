import { Router } from 'express'
import { createChecklist, deleteChecklist, listChecklist, updateChecklist } from '../controllers/checklistController.js'
const router = Router()
router.get('/:tripId', listChecklist); router.post('/:tripId', createChecklist); router.patch('/:tripId/:itemId', updateChecklist); router.delete('/:tripId/:itemId', deleteChecklist)
export default router
