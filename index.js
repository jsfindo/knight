
let start = [2,1]
let end = [5,1]




class move{
    constructor(start){
        this.positions =
        [[start[0]+2,start[1]+1]
        ,[start[0]+2,start[1]-1] 
        ,[start[0]+1,start[1]+2] 
        ,[start[0]+1,start[1]-2] ,
        [start[0]-2,start[1]+1], 
        [start[0]-2,start[1]-1] ,
        [start[0]-1,start[1]+2] ,
        [start[0]-1,start[1]-2]  ] 
    }

    
}


class moveTree{
    constructor(start){
        this.location = start 
        this.nextlocations =[[start[0]+2,start[1]+1]
        ,[start[0]+2,start[1]-1] 
        ,[start[0]+1,start[1]+2] 
        ,[start[0]+1,start[1]-2] ,
        [start[0]-2,start[1]+1], 
        [start[0]-2,start[1]-1] ,
        [start[0]-1,start[1]+2] ,
        [start[0]-1,start[1]-2]  ] 

    }
    removeIllegal() {
        this.nextlocations = this.nextlocations.filter(pos => 
            pos[0] >= 0 && pos[0] <= 7 &&
            pos[1] >= 0 && pos[1] <= 7
        );
}
    
}



let moves = []

function Knightmoves(start, end) {
    if (start[0] === end[0] && start[1] === end[1]) return [start];

    let queue = [[start, [start]]];  // [current position, path so far]
    let visited = new Set();
    visited.add(start.toString());

    while (queue.length > 0) {
        let [current, path] = queue.shift();

        let tree = new moveTree(current);
        tree.removeIllegal();

        for (let pos of tree.nextlocations) {
            if (pos[0] === end[0] && pos[1] === end[1]) {
                return [...path, pos];  // found it! return full path
            }

            if (!visited.has(pos.toString())) {
                visited.add(pos.toString());
                queue.push([pos, [...path, pos]]);
            }
        }
    }
}

console.log(Knightmoves(start, end));
// [[2,1], [4,2], [5,4], [5,1]] or similar

