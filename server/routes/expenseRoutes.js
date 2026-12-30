import { Router } from 'express'
import { balances, createExpense, deleteExpense, listExpenses } from '../controllers/expenseController.js'
const router = Router()
router.get('/:tripId', listExpenses); router.post('/:tripId', createExpense); router.delete('/:tripId/:expenseId', deleteExpense); router.get('/:tripId/balances', balances)
export default router
