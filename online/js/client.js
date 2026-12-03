var gameData = initGame();
var userName = "player";

const socket = io();
socket.on('incValChange', (incVal) => {
    document.getElementById("incValue").innerHTML = incVal;
});
socket.on('newPlayerSend', (userInfo) => {
    console.log(userInfo);
    userName = userInfo.player.name;
    gameData.user = userInfo.player;
    document.getElementById("userNameP").innerHTML = "Username: "+ userName;
});
socket.on('mapSend', (map) => {
    gameData.map = map;
    render(gameData);
});
socket.on('testData', (data) =>{
    //console.log(data);
});


function initGame(){
    let g = new Game();
    g.artist = new Artist(document.getElementById("mapCanvas").getContext("2d"));
    return g;
}

function checkClickHit(){
    let canvRect = mapCanvas.getBoundingClientRect();
    let x = (event.clientX - canvRect.left);
    let y = (event.clientY - canvRect.top);
    let map = gameData.map;

    for(let r = 0; r < map.length; r++){
        let clickRad = map[r].radius*2;
        if(clickRad < 10) {clickRad = 10;}
        if(circlePointCheck({x:map[r].x, y:map[r].y, radius:clickRad}, {x:x, y:y})){
            socket.emit("clicked", {target:r, player:gameData.user});
        }
    }
}

function countOwned(){
    let owned = {};
    for(let r = 0; r < gameData.map.length; r++){
        if(owned[gameData.map[r].owner.faction.name]){
            owned[gameData.map[r].owner.faction.name]++;
        }
        else{
            owned[gameData.map[r].owner.faction.name] = 1;
        }
    }
    console.log(owned);
}

function circlePointCheck(circle, point, print){
	//circle expects (x, y, radius)
	//point expects (x, y)
	let deltaX = circle.x - point.x;
	let deltaY = circle.y - point.y;
	if(print){
		console.log("dX: "+deltaX);
		console.log("dY: "+deltaY);
		console.log((deltaX * deltaX + deltaY * deltaY));
		console.log((circle.radius * circle.radius));
	}
	return (deltaX * deltaX + deltaY * deltaY) < (circle.radius * circle.radius)
}