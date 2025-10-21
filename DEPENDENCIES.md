# Required Dependencies

## Backend Dependencies

Install these in your server/backend directory:

```bash
npm install express-validator bcryptjs jsonwebtoken mongoose express
```

### Individual packages:
```json
{
  "dependencies": {
    "express": "^4.18.2",
    "express-validator": "^7.0.1",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^7.6.3"
  }
}
```

## Frontend Dependencies

Your React app should already have:
```bash
npm install react-router-dom
```

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-router-dom": "^6.16.0"
  }
}
```

## Installation Command

**Backend:**
```bash
cd server
npm install express-validator
```

**Frontend:** (if not already installed)
```bash
cd client
npm install react-router-dom
```
