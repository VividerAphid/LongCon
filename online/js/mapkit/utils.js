function removeAtIndex(arr, index){
	var clipped = [];
	let reps = arr.length;
	for (var r = 0; r < reps; r++){
		if(r != index){
			clipped.push(arr[r]);
		}
	}
	return clipped;
}
function removeItem(arr, item){
	var clipped = arr;
	let reps = clipped.length;
	for (var r=0; r< reps; r++){
		if(clipped[r] == item){
			clipped = removeAtIndex(clipped, r);
			r=0;
		}
	}
	return clipped;
}
function removeDupes(arr){
	var filtered = arr.filter(function(item, pos) {
			return arr.indexOf(item) == pos;
		})
	return filtered;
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
function rectangleCircleCheck(circle, rectangle){
	//circle expects (x, y, radius)
	//rectangle expects (x, y, width, height)
	let deltaX = circle.x - Math.max(rectangle.x, Math.min(circle.x, rectangle.x + rectangle.width));
	let deltaY = circle.y - Math.max(rectangle.y, Math.min(circle.y, rectangle.y + rectangle.height));
	return (deltaX * deltaX + deltaY * deltaY) < (circle.radius * circle.radius);
}
function findLength(p0,p1, coords){
	var x = coords[p0][0] - coords[p1][0];
	var y = coords[p0][1] - coords[p1][1];
	return Math.sqrt(x*x + y*y);
}
function findLengthPoints(x1, x2, y1, y2){
	var x = x1 - x2;
	var y = y1 - y2;
	return Math.sqrt(x*x + y*y);
}
function findAngle(p0,p1,p2, coords){
	var x1 = coords[p1][0]- coords[p0][0];
	var y1 = coords[p1][1]- coords[p0][1];
	var x2 = coords[p2][0]- coords[p0][0];
	var y2 = coords[p2][1]- coords[p0][1];
	return Math.acos((x1*x2+y1*y2)/(findLength(p0,p1, coords)*findLength(p0,p2, coords)));
}
function sleep(leng){
	return new Promise(resolve => setTimeout(resolve, leng));
}

function genRandomColor(returnRGBs){
	let rc = Math.floor(Math.random()*256);
    let gc = Math.floor(Math.random()*256);
    let bc = Math.floor(Math.random()*256);
    let color = "rgb("+ rc+ ","+gc+","+bc+")";
    let inverse = calcInverseColor(rc, gc, bc);
	if(returnRGBs){
		return [color, inverse, [rc, gc, bc]];
	}
	else{
		return [color, inverse];
	}
}
function calcInverseColor(r, g, b){
	return "rgb("+ (255-r) +","+(255-g) +"," +(255-b)+")";
}

function mapDataParser(old){
	let reps = old.length;
	for(let r = 0; r < reps; r++){
		old[r][0] = r;
		console.log("["+old[r][0]+", "+old[r][1] + ", " + old[r][2] + ", " + "["+old[r][3].toString()+"]],");
	}
}

function mapParser(old){
	let reps = old.length;
	for(var r = 0; r < reps; r++){
		console.log("["+old[r].getId()+", "+old[r].getCoords()[0] + ", " + old[r].getCoords()[1] + ", " + "["+old[r].getConnections().toString()+"]],");
	}
}

function connectionLinker(old, cons){
	let reps = old.length;
	let linked = old;
	for(var r = 0; r < reps; r++){
		linked[r].connections = cons[r].getConnections();
	}
	return linked;
}

function oldMapParser(old){
	let reps = old.length;
	for(var r = 0; r < reps; r++){
		old[r][0] = r;
		//own, nx, ny, col, rad, cons
		console.log("new planeto(0, "+old[r].getCoords()[0] + ", " + old[r].getCoords()[1] + ", '#fff', 10, " + "["+old[r].getConnections().toString()+"]),");
	}
}

function connectionFixer(old){
	var fixedMap = old;
	var fixedCons = [];
	let mapLeng = old.length;
	for(var r = 0; r < mapLeng; r++){
		fixedCons[r] = [];
	}
	for(var r = 0; r < mapLeng; r++){	
		if(fixedMap[r].getConnections().length > 0){
			var mini = fixedMap[r].getConnections();
			for(var t = 0; t<mini.length; t++){
				mini[t] = (mini[t] - 1);
				fixedCons[mini[t]].push(r);
			}
			for(var z = 0; z < mini.length; z++){
				fixedCons[r].push(mini[z]);
			}
		}
	}
	for(var r = 0; r < mapLeng; r++){
		fixedMap[r].connections = fixedCons[r];
	}

	//console.log(fixedCons);

	return fixedMap;
}

function scale(map, scal){
	let leng = map.length;
	for(var r = 0; r < leng; r++){
		map[r].x = map[r].x * scal;
		map[r].y = map[r].y * scal;
	}
	return map;
}

function scaleCoords(coords, scal){
	for(var r = 0; r < coords.length; r++){
		coords[r][0] = coords[r][0] * scal;
		coords[r][1] = coords[r][1] * scal;
	}
	return coords;
}

function shiftX(map, shi){
	let leng = map.length;
	for(var r = 0; r < leng; r++){
		map[r].x = map[r].x + shi;
	}
	return map;
}

function shiftY(map, shi){
	let leng = map.length;
	for(var r = 0; r < leng; r++){
		map[r].y = map[r].y + shi;
	}
	return map;
}

function copyArray(arr) {
	let cpy = Array(arr.length);
	for (var i = 0; i < arr.length; i++) {
	  let value = arr[i] ;
	  if (typeof value == "object") {
		if (Array.isArray(value))
		  value = copyArray(value);
		else
		  value = copyObject(value);
	  }
	  cpy[i] = value;
	}
	return cpy;
}
  function copyObject(obj) {
	let cpy = { };
	for (var key of obj) {
	  let value = obj[key];
	  if (typeof value == "object") {
		if (Array.isArray(value))
		  value = copyArray(value);
		else
		  value = copyObject(value);
	  }
	  cpy[i] = value;
	}
	return cpy;
}

module.exports = {removeAtIndex, genRandomColor};