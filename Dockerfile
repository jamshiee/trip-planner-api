# Base image
FROM node:20-alpine AS base

# Development stage
FROM base AS development
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM base AS production
WORKDIR /app
COPY package*.json ./
RUN npm install --only=production
COPY --from=development /app/dist ./dist
COPY --from=development /app/public ./public

# Expose port and start
EXPOSE 3001
CMD ["npm", "run", "start:prod"]
