import { WebSocketServer } from 'ws';
import { GameManager } from './GameMannager';

const wss = new WebSocketServer({ port: 8080 });

const gameManage =  new GameManager();
wss.on('connection', function connection(ws) { 
   gameManage.addUser(ws);
   ws.on("disconnect" , ()=>{
        gameManage.removeUser(ws);
   });
});