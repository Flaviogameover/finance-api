import { Router } from 'express';
import { list } from '../lib/store.js';

const router = Router();

router.get('/', async (req, res) => {
	const txs = await list();

	const income = txs
		.filter((t) => t.type === 'income')
		.reduce((a, t) => a + t.amount, 0);
	const expense = txs
		.filter((t) => t.type === 'expense')
		.reduce((a, t) => a + t.amount, 0);

	const balance = income - expense;

	const byCategory = {};
	for (const t of txs) {
		byCategory[t.category] =
			(byCategory[t.category] || 0) +
			t.amount * (t.type === 'expense' ? -1 : 1);
	}

	res.json({ income, expense, balance, byCategory });
});

export default router;