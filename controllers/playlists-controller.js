let playlists = [];

// gera ids aleatórios
function generateRandomID() {
  return Math.floor(Math.random() * 999999);
}

module.exports = {

 
  // GET /api/playlists
  // listar playlists
 
  index: (req, res) => {
    res.json(playlists);
  },



  // GET /api/playlists/:id
  // buscar playlist por id
  
  show: (req, res) => {
    const { id } = req.params

    const playlist = playlists.find(
      pl => pl.id === +id
    )

    if (!playlist) {
      return res.status(404).json({
        message: 'playlist not found'
      })
    }

    res.json(playlist);
  },


 
  // POST /api/playlists
  // criar playlist
  
  save: (req, res) => {
    const { name, tags, musics } = req.body

    // validações
    if (typeof name !== 'string') {
      return res.status(400).json({
        message: 'name must be a string'
      })
    }

    if (!Array.isArray(tags)) {
      return res.status(400).json({
        message: 'tags must be an array'
      })
    }

    if (musics && !Array.isArray(musics)) {
      return res.status(400).json({
        message: 'musics must be an array'
      })
    }

    // criando playlist
    const newPlaylist = {
      id: generateRandomID(),
      name,
      tags,
      musics: musics ?? []
    }

    // salvando playlist
    playlists.push(newPlaylist);

    res.status(201).json(newPlaylist);
  },


 
  // PUT /api/playlists/:id
  // atualizar playlist
 
  update: (req, res) => {
    const { id } = req.params
    const { name, tags } = req.body

    const playlistIndex = playlists.findIndex(
      pl => pl.id === +id
    )

    if (playlistIndex === -1) {
      return res.status(404).json({
        message: 'playlist not found'
      });
    }

    // atualizando nome
    if (typeof name === 'string') {
      playlists[playlistIndex].name = name
    }

    // atualizando tags
    if (tags && Array.isArray(tags)) {
      playlists[playlistIndex].tags = tags
    }

    res.json(playlists[playlistIndex])
  },


 
  // DELETE /api/playlists/:id
  // deletar playlist
  
  delete: (req, res) => {
    const { id } = req.params

    const playlistIndex = playlists.findIndex(
      pl => pl.id === +id
    );

    if (playlistIndex === -1) {
      return res.status(404).json({
        message: 'playlist not found'
      });
    }

    const deletedPlaylist = playlists.splice(
      playlistIndex,
      1
    );

    res.json(deletedPlaylist)
  },


  
  // POST /api/playlists/:id/musics
  // adicionar música
  
  addMusic: (req, res) => {
    const { id } = req.params
    const { title, year, artist, album } = req.body

    const playlist = playlists.find(
      pl => pl.id === +id
    );

    if (!playlist) {
      return res.status(404).json({
        message: 'playlist not found'
      });
    }

    // validações
    if (
      typeof title !== 'string' ||
      typeof year !== 'number' ||
      typeof artist !== 'string' ||
      typeof album !== 'string'
    ) {
      return res.status(400).json({
        message: 'invalid fields'
      });
    }

    const newMusic = {
      id: generateRandomID(),
      title,
      year,
      artist,
      album
    }

    // adicionando música
    playlist.musics.push(newMusic)

    res.status(201).json(newMusic)
  },


  
  // DELETE /api/playlists/:playlistId/musics/:musicId
  // remover música
  
  removeMusic: (req, res) => {
    const { playlistId, musicId } = req.params

    const playlist = playlists.find(
      pl => pl.id === +playlistId
    );

    if (!playlist) {
      return res.status(404).json({
        message: 'playlist not found'
      });
    }

    const musicIndex = playlist.musics.findIndex(
      music => music.id === +musicId
    )

    if (musicIndex === -1) {
      return res.status(404).json({
        message: 'music not found'
      });
    }

    // removendo música
    playlist.musics.splice(musicIndex, 1);

    res.status(204).end();
  }
}