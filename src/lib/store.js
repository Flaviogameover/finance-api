import prisma from './db.js';

export async function list() {
	return prisma.transaction.findMany({
		where: { deletedAt: null },
		orderBy: { date: 'desc' }, // opcional mas MUITO útil
	});
}

export async function getById(id) {
	const item = await prisma.transaction.findUnique({ where: { id } });
	if (!item || item.deletedAt) return null;
	return item;
}

export async function create(data) {
	return prisma.transaction.create({ data });
}

export async function update(id, data) {
	const item = await prisma.transaction.findUnique({ where: { id } });
	if (!item || item.deletedAt) return null;

	return prisma.transaction.update({
		where: { id },
		data,
	});
}

export async function remove(id) {
	const item = await prisma.transaction.findUnique({ where: { id } });
	if (!item || item.deletedAt) return null;

	await prisma.transaction.update({
		where: { id },
		data: { deletedAt: new Date() },
	});

	return true;
}

export async function restore(id) {
	const item = await prisma.transaction.findUnique({ where: { id } });
	if (!item || !item.deletedAt) return null;

	return prisma.transaction.update({
		where: { id },
		data: { deletedAt: null },
	});
}
