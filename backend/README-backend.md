1. Vá para a pasta backend:
   cd backend

2. Instale dependências:
   npm install

3. Crie um arquivo .env copiando .env.example e preenchendo MONGODB_URI:
   cp .env.example .env
   # editar .env e colocar sua string do MongoDB Atlas

4. Rodar (desenvolvimento):
   npm run dev
   # ou: npm start

A API vai rodar em http://localhost:5000 por padrão.
Endpoints:
GET   /api/tasks
POST  /api/tasks    { title: "..." }
PUT   /api/tasks/:id  { title?: "...", done?: true/false }
DELETE /api/tasks/:id
