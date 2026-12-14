FROM node:20-alpine

ARG GH_PACKAGES_TOKEN
RUN npm config set "//npm.pkg.github.com/:_authToken" "$GH_PACKAGES_TOKEN" \
  && npm config set @mbarbosasan:registry=https://npm.pkg.github.com

WORKDIR /app
COPY package*.json ./
RUN npm install --package-lock-only --ignore-scripts && npm ci --only=production

COPY . .
EXPOSE 3000
CMD ["npm", "start"]