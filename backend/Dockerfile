FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY . .

COPY entrypoint.sh /app/entrypoint.sh
RUN chmod 755 /app/entrypoint.sh

ENV DATABASE_PATH=/app/data/database.sqlite3
EXPOSE 3001

ENTRYPOINT ["sh", "/app/entrypoint.sh"]
