# Use official Node image
FROM node:18-alpine

WORKDIR /usr/src/app

# copy package.json first for install caching
COPY package.json package-lock.json* pnpm-lock.yaml* ./

# install dependencies
RUN npm ci --omit=dev

# copy project files
COPY . .

# generate prisma client
RUN npx prisma generate

# build
RUN npm run build

EXPOSE 3001

CMD ["npm", "run", "start"]
