const express = require('express');
const playlistsRouter = require('./routes');

const app = express();

// permite receber JSON
app.use(express.json());

// rotas
app.use('/api/playlists', playlistsRouter);

// porta do servidor
const PORT = 3000

app.listen(PORT, () => {
  console.log('Servidor iniciado!')
});