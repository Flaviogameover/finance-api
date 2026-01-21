import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
	definition: {
		openapi: '3.0.0',
		info: {
			title: 'Finance API',
			version: '1.0.2',
			description: 'API simples para gerenciamento financeiro',
		},
		servers: [
			{
				url: 'http://localhost:3333',
				description: 'Local server',
			},
		],
		tags: [
			{ name: 'Transactions', description: 'Operações de transações' },
			{ name: 'Summary', description: 'Operações gerais' },
		],
	},
	apis: ['./src/routes/*.js', './src/swagger/**/*.js'],
};

export const swaggerSpec = swaggerJSDoc(options);
export { swaggerUi };
