import { Router } from 'express';
import { z } from 'zod';
import {
	getById,
	create,
	update,
	remove,
	list,
	restore,
} from '../lib/store.js';

const router = Router();

const TransactionSchema = z.object({
	type: z.enum(['income', 'expense']),
	title: z.string().min(1),
	amount: z.number().int().positive(), //centavos
	category: z.string().min(1),
	date: z.iso.datetime().optional(),
});

/**
 * @swagger
 * /transactions:
 *   get:
 *     tags: [Transactions]
 *     summary: Lista transações (não deletadas)
 *     responses:
 *       200:
 *         description: Lista de transações
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Transaction'
 */

router.get('/', async (req, res) => {
	const items = await list();
	res.json(items);
});

/**
 * @swagger
 * /transactions/{id}:
 *   get:
 *     tags: [Transactions]
 *     summary: Busca transação por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Transação encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Transaction'
 *       404:
 *         description: Não encontrada
 */
router.get('/:id', async (req, res) => {
	const id = Number(req.params.id);
	const item = await getById(id);
	if (!item)
		return res.status(404).json({
			error: 'Not found',
		});
	res.json(item);
});

/**
 * @swagger
 * /transactions:
 *   post:
 *     tags: [Transactions]
 *     summary: Cria uma transação
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TransactionCreateDTO'
 *     responses:
 *       201:
 *         description: Criada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Transaction'
 */
router.post('/', async (req, res) => {
	const parsed = TransactionSchema.safeParse(req.body);
	if (!parsed.success)
		return res.status(400).json({
			error: parsed.error.flatten(),
		});
	const data = parsed.data;

	console.log(data);
	const created = await create({
		...data,
		date: data.date ?? new Date().toISOString(),
	});

	res.status(201).json(created);
});

/**
 * @swagger
 * /transactions/{id}:
 *   patch:
 *     tags: [Transactions]
 *     summary: Atualiza parcialmente uma transação
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 $ref: '#/components/schemas/TransactionType'
 *               title:
 *                 type: string
 *               amount:
 *                 type: integer
 *                 minimum: 1
 *               category:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Atualizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Transaction'
 *       404:
 *         description: Não encontrada
 */
router.patch('/:id', async (req, res) => {
	const id = Number(req.params.id);

	const PartialSchema = TransactionSchema.partial();
	const parsed = PartialSchema.safeParse(req.body);
	if (!parsed.success)
		return res.status(400).json({ error: parsed.error.flatten() });

	const updated = await update(id, parsed.data);
	if (!updated) return res.status(404).json({ error: 'Not found' });

	return res.json(updated);
});

/**
 * @swagger
 * /transactions/{id}:
 *   delete:
 *     tags: [Transactions]
 *     summary: Soft delete de uma transação
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Removida (soft delete)
 *       404:
 *         description: Não encontrada
 */
router.delete('/:id', async (req, res) => {
	const id = Number(req.params.id);
	const ok = await remove(id);
	if (!ok)
		return res.status(404).json({
			error: 'Not found',
		});
	res.status(204).send();
});

/**
 * @swagger
 * /transactions/restore/{id}:
 *   patch:
 *     tags: [Transactions]
 *     summary: Restaura uma transação previamente deletada
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Restaurada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Transaction'
 *       404:
 *         description: Não encontrada
 */
router.patch('/restore/:id', async (req, res) => {
	const id = Number(req.params.id);
	const item = await restore(id);

	if (!item) return res.status(404).json({ error: 'Not found' });

	return res.status(200).json(item);
});

export default router;
