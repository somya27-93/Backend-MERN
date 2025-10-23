FROM node:22-alpine
#set working directory
WORKDIR /app
COPY  package*.json ./
RUN npm install
#copy rest of code
COPY . .
EXPOSE 8000
#sttart backend
CMD ["npm", "run", "dev"]