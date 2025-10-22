# Use official Node LTS as a base image
FROM node:18-alpine AS builder


# Create app directory
WORKDIR /usr/src/app


# Copy dependency manifests and install only production deps
COPY package.json package-lock.json* ./
RUN npm ci --only=production || npm install --production


# Copy app source
COPY . .


# Use a smaller runtime image
FROM node:18-alpine
WORKDIR /usr/src/app


# Copy node_modules from builder
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app .


EXPOSE 3000
ENV PORT=3000
CMD ["node", "index.js"]