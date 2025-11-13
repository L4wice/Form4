1. Vá para a pasta frontend:
   cd frontend

2. Instale dependências:
   npm install
   # ou: expo install

3. Editar BASE_URL em App.js:
   - Se usar emulador: http://localhost:5000
   - Se usar celular físico: http://SEU_IP_LOCAL:5000 (ex: http://192.168.0.50:5000)
   - Alternativa: usar Expo Tunnel (expo start -> Tunnel) que permite usar localhost no celular.

4. Rodar app:
   expo start
   # abra no emulator ou no app Expo Go no celular
