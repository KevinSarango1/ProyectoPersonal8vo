# Frontend Dockerfile - React/Vite
# Stage 1: Build
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Stage 2: Production server
FROM node:18-alpine

WORKDIR /app

# Install serve to run the app
RUN npm install -g serve

# Copy built application from builder
COPY --from=builder /app/dist ./dist

# Create a simple server script
RUN echo '#!/bin/sh\nserve -s dist -l 5173' > server.sh && chmod +x server.sh

EXPOSE 5173

CMD ["serve", "-s", "dist", "-l", "5173"]
