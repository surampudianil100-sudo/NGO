
import serverless from 'serverless-http';
import app from './app.js';
import connectDB from './config/db.js';

const proxy = serverless(app);

export const handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;

  try {
    const path = event.rawPath || event.path || '';
    const method =
      event.requestContext?.http?.method ||
      event.httpMethod;

    if (path !== '/api/health' && method !== 'OPTIONS') {
      await connectDB();
    }

    return await proxy(event, context);

  } catch (error) {
    console.error('Lambda execution failed:', error.message);

    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        status: 'error',
        message: 'Internal server error'
      })
    };
  }
};
