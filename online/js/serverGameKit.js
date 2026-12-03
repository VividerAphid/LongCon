const maps = require("./mapkit/map.js");
const nameKit = require("./nameKit.js");
const utils = require("./mapkit/utils.js");
const {Player, Faction} = require("./serverClasses.js");

var currentPlayerId = 1;
var currentFactionId = 1;
var factionNames = nameKit.nouns.slice();
var factionColors = [{color:"#ff0000",chars:"A",inverse:"#00ffff"}, //standard player colours
    {color:"#00ff00",chars:"B",inverse:"#ff00ff"}, 
    {color:"#0000ff",chars:"C",inverse:"#ffff00"}, 
    {color:"#ffff00",chars:"D",inverse:"#0000ff"}, 
    {color:"#ff00ff",chars:"E",inverse:"#00ff00"}, 
    {color:"#00cccc",chars:"F",inverse:"#ff3333"}, 
    {color:"#e65c00",chars:"G",inverse:"#19a3ff"}, 
    {color:"#2e5cb8",chars:"H",inverse:"#d1a347"}, 
    {color:"#800080",chars:"I",inverse:"#7fff7f"}, 
    {color:"#663300",chars:"J",inverse:"#99ccff"}, 
    {color:"#ff8080",chars:"K",inverse:"#007f7f"}, 
    {color:"#00802b",chars:"L",inverse:"#ff7fd4"}, 
    {color:"#008080",chars:"M",inverse:"#ff7f7f"}, 
    {color:"#800000",chars:"N",inverse:"#7fffff"}, 
    {color:"#666699",chars:"O",inverse:"#999966"}, 
    {color:"#cc9900",chars:"P",inverse:"#3366ff"}];

function testMap(){
    return maps.convertMap(maps.theX());
}

function loadDefenseAndNeut(map, defenseCap){
    let neutPlayer = new Player(0, "neutral");
    let neutFaction = new Faction(0, "neutralF", {color: "#ddd", chars: ""});
    neutPlayer.faction = neutFaction;
    for(let r = 0; r < map.length; r++){
        map[r].defense = Math.floor(Math.random()* defenseCap);
        map[r].owner = neutPlayer;
    }
    return map;
}

function setTestSpawns(map){
    let players = [new Player(1, "Red"), new Player(2, "Blue"), new Player(3, "Lime"), new Player(4, "Yellow"), new Player(5, "Huh"), new Player(6, "Huhhh")];
    let factions = [createFaction(), createFaction(), createFaction(), createFaction(), createFaction(), createFaction()];
    let spawnCount = 100;
    for(let r = 0; r < factions.length; r++){
        players[r].faction = factions[r];
        //factions[r].players.push(players[r]);
    }
    for(let r = 0; r < spawnCount; r++){
        //console.log(r);
        for(let t = 0; t < factions.length; t++){
            let pick = Math.floor(Math.random()*map.length);
            map[pick].owner = players[t];
        }
    }
    return map;
}

function setupMap(){
    let map = testMap();
    map = loadDefenseAndNeut(map, 1500);
    map = setTestSpawns(map);
    return map;
}

function createNewUserData(){
    let player = new Player(currentPlayerId, nameKit.getName());
    let faction = createRNGFaction();
    faction.name = player.name+"'s Faction";
    player.faction = faction;
    //faction.players.push(player);
    currentPlayerId++;
    return {player:player, faction:faction};
}

function createRNGFaction(){
    let faction = new Faction(currentPlayerId, "Default", {});
    let charSet = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v',
        'w', 'x', 'y', 'z', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    let charPicks = [Math.floor(Math.random()*charSet.length), Math.floor(Math.random()*charSet.length), Math.floor(Math.random()*charSet.length)];
    let chars = charSet[charPicks[0]] + charSet[charPicks[1]] + charSet[charPicks[2]];
    let colors = utils.genRandomColor(true);
    faction.colorSet = {color:colors[0], chars:chars};
    return faction;
}

function createFaction(){
    let namePick = Math.floor(Math.random()*factionNames.length);
    let faction = new Faction(currentFactionId, factionNames[namePick], factionColors[currentFactionId]);
    factionNames = utils.removeAtIndex(factionNames, namePick);
    currentFactionId++;
    return faction;
}

exports.setupMap = setupMap;
exports.createNewUserData = createNewUserData;