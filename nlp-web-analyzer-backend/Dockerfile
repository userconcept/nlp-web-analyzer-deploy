FROM node:24.11.0-slim AS build

WORKDIR /app

RUN apt-get update && apt-get install -y \
    g++ make python3 \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
COPY tsconfig.json ./

RUN npm ci --cache /tmp/empty-cache

COPY src ./src

RUN npm run build


FROM node:24.11.0-slim AS prod

WORKDIR /app

RUN apt-get update && apt-get install -y \
    chromium \
    chromium-sandbox \
    libx11-6 \
    libxcomposite1 \
    libxcursor1 \
    libxdamage1 \
    libxi6 \
    libxtst6 \
    libnss3 \
    libatk1.0-0 \
    libatk-bridge2.0-0 \
    libcups2 \
    libdrm2 \
    libxrandr2 \
    libgbm1 \
    libpango-1.0-0 \
    libasound2 \
    libxshmfence1 \
    fonts-liberation \
    && rm -rf /var/lib/apt/lists/*

ENV PUPPETEER_EXECUTABLE_PATH="/usr/bin/chromium"

COPY package*.json ./

RUN npm ci --omit=dev --cache /tmp/empty-cache

COPY --from=build /app/dist ./dist

EXPOSE 4000

CMD ["node", "dist/server.js"]
