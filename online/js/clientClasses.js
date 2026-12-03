class Star{
    constructor(id, x, y, name, prod, cons){
        this.id = id;
        this.x = x;
        this.y = y;
        this.name = name;
        this.prod = prod;
        this.defcap = this.prod * 100; //Cap for bucketMode
        this.defense = 0;
        this.owner = {};
        this.connections = cons || []; //list of integers
        this.constShowing = false;
        this.radius = 0;
        this.constId = -1;
        this.labelOffsets = {dXOffset: 15, dYOffset: 25, pXOffset: 10, pYOffset: 35};
        this.calcRad();
    }
    get color(){
        return this.owner.color;
    }
    get colorInverse(){
        return this.faction.colorInverse;
    }
    get colorChars(){
        return this.faction.colorChars;
    }
    get cap(){
        if(this.constShowing){
            return this.defcap * 2;
        }
        else{
            return this.defcap;
        }
    }
    get faction(){
        return this.owner.faction;
    }
    set production(val){
        this.prod = val;
        this.calcRad();
        this.defcap = this.prod * 100;
    }
    calcRad(){
        this.radius = 10*(this.prod/100);
        // this.labelOffsets.dXOffset = 15 * (this.prod / 10);
        // this.labelOffsets.dYOffset = 25 * (this.prod / 10);
        // this.labelOffsets.pXOffset = 10 * (this.prod / 10);
        // this.labelOffsets.pYOffset = 35 * (this.prod / 10);
    }
    drawStar(art){
        art.drawStar(this.x, this.y, this.color, this.radius);
    }
    drawLabels(art, drawFactionLabels, drawProdLabels){
        let constMult = "";
        if(this.constShowing){constMult = " (x2)"}
        art.drawText(this.x-this.labelOffsets.dXOffset, this.y-this.labelOffsets.dYOffset, this.defense, art.labelFont, this.color); //Defense label   
        if(drawProdLabels){art.drawText(this.x-this.labelOffsets.pXOffset, this.y+this.labelOffsets.pYOffset, "+"+this.prod + constMult, art.labelFont, this.color);} //Prod label       
        if(drawFactionLabels){
            art.drawText(this.x-7, this.y, this.colorChars, art.labelFont, this.colorInverse);
        }
    }
    drawDebugs(art){
        art.drawText(this.x-10, this.y, this.id, art.labelFont, "#f00");
    }
}

class Faction{
    constructor(id, name, colorSet){
        this.id = id;
        this.name = name;
        this.colorSet = colorSet;
        this.players = [];
        this.targets = [];
        this.coordinator = "";
        this.owned = [];
        this.bucket = 1000; //Available hits in bucketMode
    }
    get color(){
        return this.colorSet.color;
    }
    get colorInverse(){
        return this.colorSet.inverse;
    }
    get colorChars(){
        return this.colorSet.chars;
    }
    getOwned(){
        return this.owned;
    }
    getScore(map){
        //Return score / prod value
        let owned = this.getOwned();
        let score = 0;
        for(let r in owned){
            score += owned[r].prod;
            if(owned[r].constShowing){
                score += owned[r].prod;
            }
        }
        return score;
    }
    getTotalDefense(map){
        //Return total defense across all owned stars
        let owned = this.getOwned();
        let defense = 0;
        for(let r in owned){
            defense += owned[r].defense;
        }
        return defense;
    }
    getOwnedIds(map){
        let ids = [];
        for(let r = 0; r < this.owned.length; r++){
            ids.push(this.owned[r].id);
        }
        return ids;
    }
    updateOwned(target, isRemove){
        if(isRemove){
            this.owned = removeItem(this.owned, target);
        }
        else{
            this.owned.push(target);
        }
    }
    calcInitialOwned(map){
        let owned = [];
        for(let r = 0; r < map.length; r++){
            if(map[r].faction.id == this.id){
                owned.push(map[r]);
            }
        }
        this.owned = owned;
    }
}

class Game{
    constructor(){
        this.map = [];
        this.factions = [];
        this.players = [];
        this.user = {};
        this.ships = [];
        this.artist = {};
    }
}