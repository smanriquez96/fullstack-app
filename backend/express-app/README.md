# Express TypeScript Application

A modern Express.js application built with TypeScript, featuring strict type checking, ESLint, and Prettier.

## Features

- ✅ TypeScript with strict mode enabled
- ✅ ESLint with TypeScript support
- ✅ Prettier for code formatting
- ✅ Express.js with security middleware (Helmet)
- ✅ CORS support
- ✅ Request logging (Morgan)
- ✅ Environment variable management (dotenv)
- ✅ Graceful shutdown handling
- ✅ Error handling middleware
- ✅ Dependency injection pattern
- ✅ Controller-based architecture
- ✅ Docker support with multi-stage builds
- ✅ Modern project structure

## Prerequisites

- Node.js >= 18.0.0
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with your configuration (optional):
```bash
# Example environment variables
PORT=3000
NODE_ENV=development
CORS_ORIGIN=*
```

## Development

Run the development server with hot reload:
```bash
npm run dev
```

## Production

Build the TypeScript code:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## Docker

Build the Docker image:
```bash
docker build -t express-app .
```

Run the container:
```bash
docker run -p 3000:3000 express-app
```

Or use docker-compose from the project root.

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Type check without emitting files

## Project Structure

```
express-app/
├── src/
│   ├── app.ts              # Express app configuration
│   ├── index.ts            # Application entry point
│   ├── controllers/        # Business logic controllers
│   │   ├── index.ts        # Controller exports
│   │   └── types/          # Type definitions
│   ├── routes/             # Route handlers
│   │   ├── index.ts        # Route exports with DI
│   │   └── health.ts       # Health check route factory
│   └── middleware/         # Custom middleware
│       ├── errorHandler.ts
│       └── notFoundHandler.ts
├── dist/                   # Compiled JavaScript (generated)
├── Dockerfile              # Docker configuration
├── tsconfig.json           # TypeScript configuration
├── .eslintrc.json          # ESLint configuration
├── .prettierrc.json        # Prettier configuration
└── package.json
```

## API Endpoints

- `GET /health` - Health check endpoint
  - Returns: `{ status: 'ok', timestamp: string, uptime: number }`

## TypeScript Configuration

The project uses TypeScript in strict mode with additional strict checks:
- `strict: true`
- `noUnusedLocals: true`
- `noUnusedParameters: true`
- `noImplicitReturns: true`
- `noUncheckedIndexedAccess: true`
- And more...

## Linting

ESLint is configured with:
- TypeScript ESLint plugin
- Recommended rules
- Type-aware linting
- Prettier integration

## Architecture

The application follows a clean architecture pattern:

- **Controllers**: Handle business logic and return data
- **Routes**: Define endpoints and use dependency injection to receive controllers
- **Middleware**: Handle cross-cutting concerns (errors, logging, security)
- **Types**: Shared type definitions

This pattern enables:
- Easy testing (controllers can be mocked)
- Separation of concerns
- Flexible dependency management

## License

MIT

