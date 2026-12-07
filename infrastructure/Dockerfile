FROM node:24-bookworm-slim AS build
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*
COPY package*.json prisma.config.ts ./
COPY packages/database/prisma/schema.prisma packages/database/prisma/schema.prisma
RUN npm ci
COPY . .
RUN npm run build
RUN chown -R node:node apps/web/.next

FROM build AS runtime
ENV NODE_ENV=production
USER node
EXPOSE 3000
CMD ["npm","run","start","--","--hostname","0.0.0.0"]
