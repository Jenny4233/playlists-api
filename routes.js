const express = require('express')
const playlistsController = require('./controllers/playlists-controller')

const playlistsRouter = express.Router()


//======= PLAYLISTS ========\\

// listar playlists
playlistsRouter.get(
  '/',
  playlistsController.index
)

// buscar playlist por id
playlistsRouter.get(
  '/:id',
  playlistsController.show
)

// criar playlist
playlistsRouter.post(
  '/',
  playlistsController.save
)

// atualizar playlist
playlistsRouter.put(
  '/:id',
  playlistsController.update
)

// deletar playlist
playlistsRouter.delete(
  '/:id',
  playlistsController.delete
)



//========= MÚSICAS ===========\\


// adicionar música na playlist
playlistsRouter.post(
  '/:id/musics',
  playlistsController.addMusic
)

// remover música da playlist
playlistsRouter.delete(
  '/:playlistId/musics/:musicId',
  playlistsController.removeMusic
)

module.exports = playlistsRouter