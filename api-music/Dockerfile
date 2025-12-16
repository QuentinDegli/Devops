FROM node:20.19.6-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install 

# Copy application files
COPY . .

# Expose port
EXPOSE 1993

# Start the application
CMD ["npm", "start"]
