function render(gameData){
    gameData.artist.ctx.clearRect(0,0,1000,1000);
    for(let r = 0; r < gameData.map.length; r++){
        gameData.artist.drawConnections(gameData.map[r], gameData.map);
    }

    for(let r = 0; r < gameData.map.length; r++){
        let star = gameData.map[r];
        gameData.artist.drawStar(star.x, star.y, star.owner.faction.colorSet.color, star.radius);
    }
}