# knowBetter

## Project Overview
This is a simple Node.js application that provides a health check API using Express. The application is structured to separate concerns, with routes and controllers defined in their respective directories.

## Project Structure
```
my-node-app
├── src
│   ├── app.js
│   ├── routes
│   │   └── health.js
│   └── controllers
│       └── healthController.js
├── package.json
└── README.md
```

## Setup Instructions

1. **Clone the repository**
   ```
   git clone <repository-url>
   cd my-node-app
   ```

2. **Install dependencies**
   ```
   npm install
   ```

3. **Run the application**
   ```
   npm start
   ```

## API Usage

### Health Check API

- **Endpoint:** `/health`
- **Method:** GET
- **Response:** 
  - Status: 200 OK
  - Body: 
    ```json
    {
      "status": "UP"
    }
    ```

This API can be used to check the health status of the application.