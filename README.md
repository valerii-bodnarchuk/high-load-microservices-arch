# Fastify Microservice Scaffold

A clean, modular Fastify microservice scaffold designed for high-load systems. It includes dependency injection, configuration management, and a feature-based structure to promote separation of concerns.

## Project Structure

```
.
├── src
│   ├── app                 # Core server logic (main entrypoint, server factory)
│   ├── common              # Shared utilities (logging, etc.)
│   ├── config              # Environment configuration and validation
│   ├── container           # Dependency injection container setup
│   ├── modules             # Feature modules (e.g., users, products)
│   │   └── health          # Example health check module
│   └── plugins             # Fastify plugins
└── test                    # Automated tests
    └── modules
```

## Getting Started

1.  **Install dependencies:**

    ```bash
    npm install
    ```

2.  **Create an environment file:**

    Copy the example environment file and customize it as needed.

    ```bash
    cp .env.example .env
    ```

3.  **Run in development mode:**

    This command starts the server with hot-reloading.

    ```bash
    npm run dev
    ```

    The server will be available at `http://localhost:3000`.

## Available Scripts

-   `npm run dev`: Start the development server with hot-reloading.
-   `npm run build`: Compile the TypeScript code to JavaScript.
-   `npm run start`: Start the production server (requires a prior build).
-   `npm run lint`: Lint the codebase.
-   `npm run test`: Run the test suite.

## Building and Running with Docker

1.  **Build the Docker image:**

    ```bash
    docker build -t fastify-microservice .
    ```

2.  **Run the Docker container:**

    ```bash
    docker run -p 3005:3005 fastify-microservice
    ```
