#!/bin/bash

BASE_DIR="/home/office/Videos/aa/ecommerce-microservices"

for service in auth-service user-service product-service cart-service order-service payment-service; do
  cd "$BASE_DIR/$service"
  
  cat << 'EOF' > src/index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Basic health check
app.get('/health', (req, res) => res.status(200).json({ status: 'ok', service: 'SERVICE_NAME' }));

EOF

  # Fix service name in health check
  sed -i "s/SERVICE_NAME/$service/g" src/index.js

  # Setup generic connectDB function
  if [ "$service" != "payment-service" ]; then
    cat << 'EOF' >> src/index.js

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log(`Connected to MongoDB for ${process.env.MONGO_URI}`);
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

connectDB();
EOF
  fi

  # Basic error handler
  cat << 'EOF' >> src/index.js

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

app.listen(PORT, () => console.log(`Service running on port ${PORT}`));
EOF

  # Dockerfile
  cat << 'EOF' > Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
EOF

  # Update package.json start script
  sed -i 's/"test": "echo \\"Error: no test specified\\" && exit 1"/"start": "node src\\/index.js", "dev": "nodemon src\\/index.js"/' package.json

done
