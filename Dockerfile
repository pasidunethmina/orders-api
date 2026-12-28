# Start from a small Linux system that already has Node.js 26 installed.
FROM node:26-alpine

# Work inside the /app folder of the image.
WORKDIR /app

# Copy the app's files from your computer into the image.
COPY package.json server.js ./

# Run as the limited "node" user instead of the all-powerful root user.
USER node

# Note for readers: the app listens on port 8080.
EXPOSE 8080

# The command that runs when a container starts.
CMD ["node", "server.js"]
