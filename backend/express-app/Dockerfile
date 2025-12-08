FROM node:24-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (including devDependencies for development)
RUN npm install

# Copy source files
COPY . .

EXPOSE 3001

# Start development server with hot reload
CMD ["npm", "run", "dev"]