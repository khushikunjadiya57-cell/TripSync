import { Router } from 'express'
import { createItinerary, deleteItinerary, listItinerary, updateItinerary } from '../controllers/itineraryController.js'
const router = Router()
router.get('/:tripId', listItinerary); router.post('/:tripId', createItinerary); router.patch('/:tripId/:itemId', updateItinerary); router.delete('/:tripId/:itemId', deleteItinerary)
export default router
