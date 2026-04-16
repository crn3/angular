// function add(x: number, y: number)
// {
// 	let sum: number=x+y;
//     return sum;
// }

//arrow function
let add = (x: number, y: number) => {return x+y;}

// function max(x: Array<number>)
// {
// 	return Math.max(...x);
// }

let max = (x: Array<number>) => {return Math.max(...x)}

console.log(add(1,2));
console.log(max([1,2,3,4,5,6]));
