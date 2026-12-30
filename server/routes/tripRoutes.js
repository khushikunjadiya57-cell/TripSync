import { Router } from 'express'
import { addMember, createTrip, deleteTrip, getTrip, listTrips, removeMember, updateTrip } from '../controllers/tripController.js'
const router = Router()
router.get('/', listTrips); router.post('/', createTrip); router.get('/:tripId', getTrip); router.patch('/:tripId', updateTrip); router.delete('/:tripId', deleteTrip); router.post('/:tripId/members', addMember); router.delete('/:tripId/members/:userId', removeMember)
export default router
