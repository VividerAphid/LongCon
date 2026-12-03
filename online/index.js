const express = require('express');
const { createServer } = require('node:http');
const { join } = require('node:path');
const { Server } = require('socket.io');
const gameKit = require('./js/serverGameKit.js');
const port = 23115;

const app = express();
const server = createServer(app);
const io = new Server(server);

const options = {
  dotfiles: 'ignore',
  etag: false,
  extensions: ['htm', 'html', 'js', 'css'],
  index: false,
  maxAge: '1d',
  redirect: false,
  setHeaders (res, path, stat) {
    res.set('x-timestamp', Date.now())
    if (path.endsWith(".js")) {
      res.set("Content-Type", "application/javascript");
    }
    if (path.endsWith(".css")){
      res.set("Content-Type", "text/css");
    }
  }
}


var map = gameKit.setupMap();

app.use(express.static(join(__dirname, "js"), options));
app.use(express.static(join(__dirname, "css"), options));
app.get('/', (req, res) => {
  res.sendFile(join(__dirname, 'index.html'));
});

io.on('connection', (socket) => {
  console.log('a user connected');
  handleJoin(socket,io);
  //io.emit('testData', {id:69, name:"huh", doTheThing:function(){console.log("Thing was did");}});
  socket.on('clicked', (info) => {
      //console.log("click registered");
      handleClick(info);
      io.emit('mapSend', map);
  } )
});

server.listen(port, () => {
  console.log('server running at http://localhost:'+port);
});

function handleClick(info){
  map[info.target].owner = info.player;
}

function handleJoin(socket, io){
  let playerInfo = gameKit.createNewUserData();
  socket.join('init');
  //io.to('init').emit('userNameReceive', playerInfo.player.name);
  io.to('init').emit('newPlayerSend', playerInfo);
  io.to('init').emit('mapSend', map);
  socket.leave('init');
}