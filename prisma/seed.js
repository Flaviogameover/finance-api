import prisma from '../src/lib/db.js';

async function main() {
	console.log('🌱 Seeding transactions...');

	await prisma.transaction.createMany({
		data: [
			// =========================
			// INCOME
			// =========================
			{
				type: 'income',
				title: 'Salário',
				amount: 450000,
				category: 'Salário',
				date: new Date('2026-01-05T09:00:00.000Z'),
			},
			{
				type: 'income',
				title: 'Projeto Freelancer',
				amount: 180000,
				category: 'Freelance',
				date: new Date('2026-01-12T14:30:00.000Z'),
			},
			{
				type: 'income',
				title: 'Venda de item usado',
				amount: 65000,
				category: 'Renda Extra',
			},

			// =========================
			// EXPENSE
			// =========================
			{
				type: 'expense',
				title: 'Almoço',
				amount: 3200,
				category: 'Alimentação',
				date: new Date('2026-01-14T12:45:00.000Z'),
			},
			{
				type: 'expense',
				title: 'Uber',
				amount: 2800,
				category: 'Transporte',
			},
			{
				type: 'expense',
				title: 'Jogo na Steam',
				amount: 8999,
				category: 'Lazer',
				date: new Date('2026-01-10T21:15:00.000Z'),
			},

			// =========================
			// CONTAS FIXAS
			// =========================
			{
				type: 'expense',
				title: 'Internet',
				amount: 11990,
				category: 'Contas Fixas',
				date: new Date('2026-01-03T08:00:00.000Z'),
			},
			{
				type: 'expense',
				title: 'Energia elétrica',
				amount: 18540,
				category: 'Contas Fixas',
			},
		],
	});

	console.log('✅ Seed finalizado com sucesso');
}

main()
	.catch((e) => {
		console.error('❌ Erro no seed:', e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
