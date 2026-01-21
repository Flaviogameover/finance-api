/**
 * @swagger
 * components:
 *   schemas:
 *     TransactionType:
 *       type: string
 *       enum: [income, expense]
 *
 *     TransactionCreateDTO:
 *       type: object
 *       required: [type, title, amount, category]
 *       properties:
 *         type:
 *           $ref: '#/components/schemas/TransactionType'
 *         title:
 *           type: string
 *           minLength: 1
 *           example: "Salário"
 *         amount:
 *           type: integer
 *           minimum: 1
 *           description: "Valor em centavos (inteiro positivo)"
 *           example: 250000
 *         category:
 *           type: string
 *           minLength: 1
 *           example: "Trabalho"
 *         date:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           description: "Se não enviado, o Prisma usa o default now()"
 *           example: "2026-01-20T12:30:00.000Z"
 *
 *     Transaction:
 *       type: object
 *       required: [id, type, title, amount, category, date, createdAt, updatedAt]
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         type:
 *           $ref: '#/components/schemas/TransactionType'
 *         title:
 *           type: string
 *           example: "Aluguel"
 *         amount:
 *           type: integer
 *           example: 180000
 *         category:
 *           type: string
 *           example: "Casa"
 *         date:
 *           type: string
 *           format: date-time
 *           example: "2026-01-20T12:30:00.000Z"
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2026-01-20T12:30:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2026-01-20T12:35:00.000Z"
 *         deletedAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           example: null
 *
 *   responses:
 *     ValidationError:
 *       description: Erro de validação (Zod)
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               error:
 *                 type: object
 */
