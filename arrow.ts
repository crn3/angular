// function factorial(value: number){
// 	let answer: number = 1;
// 	for(let i=value;i>0;i--)
// 	{
// 		answer=answer*i;
// 	}
// 	return answer;
// }

//function expression
// let factorial = function(value: number){
// 	let answer: number = 1;
// 	for(let i=value;i>0;i--)
// 	{
// 		answer=answer*i;
// 	}
// 	return answer;
// }
// console.log(factorial(4));

//arrow function
// let factorial = (value: number) => {
// 	let answer: number = 1;
// 	for(let i=value;i>0;i--)
// 	{
// 		answer=answer*i;
// 	}
// 	return answer;
// }
// console.log(factorial(4));

//simplified arrow function
let factorial = (value: number) => {
	let answer: number = 1;
	for(let i=value;i>0;i--)
	{
		answer=answer*i;
	}
	return answer;
}
console.log(factorial(4));