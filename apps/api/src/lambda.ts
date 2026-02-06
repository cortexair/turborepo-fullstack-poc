import awsLambdaFastify from '@fastify/aws-lambda';
import { buildApp } from './app.js';

let handler: ReturnType<typeof awsLambdaFastify>;

export const main = async (event: any, context: any) => {
  if (!handler) {
    const app = await buildApp();
    handler = awsLambdaFastify(app);
  }
  return handler(event, context);
};
