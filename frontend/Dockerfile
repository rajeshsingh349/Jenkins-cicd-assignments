
# Use the official Node.js 20 Alpine image
FROM node:20-alpine

# Set the working directory
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install production dependencies
RUN npm install --omit=dev

# Copy the frontend application
COPY . .

# Expose the Express application port
EXPOSE 3000

# Start the frontend application
CMD ["npm", "start"]
