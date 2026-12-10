// basic array picking with 2 elements
let Array = [["wow", 20], ["fantastic baby", 404]];

console.log(Array[2]);
console.log(Array[1]);

// multi dimensional arrays

let multArray = [[1,2], [3,4], [5,6], [[7,8], 9,10]];

console.log(multArray[0][0]) ; // picks the first element inside the first array
console.log(multArray[3][1]) ; // picks 9
console.log(multArray[3][0][1]) ; // picks the second element inside the inner array of the fourth array

