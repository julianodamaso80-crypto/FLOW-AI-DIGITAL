# ============================================================
# FlowAI Digital — site-v9 (LP cinematográfica com rolagem 3D) — produção ativa
# Anterior: Dockerfile.v7 (site-v7, guardado) / Dockerfile.v8 (site-v8, nunca
# foi ao ar). Para reverter, renomeie o Dockerfile antigo de volta para
# "Dockerfile".
# ============================================================

# ---- Estágio 1: build do site Next.js ----
FROM node:20-alpine AS builder
WORKDIR /build
COPY site-v9/package.json site-v9/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY site-v9/ ./
RUN npm run build
# resultado: /build/out (site estático)

# ---- Estágio 2: nginx servindo o export estático ----
FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /build/out/ /usr/share/nginx/html/
COPY site-v9/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
