
import swaggerJSDoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Enterprise Application API',
      version: '1.0.0',
      description: 'API documentation for the Enterprise Application',
      contact: {
        name: 'Support Team',
        email: 'support@enterpriseapp.com'
      }
    },
    servers: [
      {
        url: 'https://api.enterpriseapp.com/v1',
        description: 'Production server'
      },
      {
        url: 'https://staging.api.enterpriseapp.com/v1',
        description: 'Staging server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./**/*.ts'], // Path to the API docs
};

const swaggerDocs = swaggerJSDoc(options);

export default swaggerDocs;
