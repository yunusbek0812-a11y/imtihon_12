// 1-masala 
// function rearrange(arr) {
//   arr.sort((a, b) => a - b);
//   let res = [];
//   let left = 0;
//   let right = arr.length - 1;
//   for (let i = 0; i < arr.length; i++) {
//     if (i % 2 === 0) {
//       res.push(arr[right--]); 
//     } else {
//       res.push(arr[left++]);
//     }
//   }
//   return res;
// }
// let arr = [3,1,4,1,5,9,2];
// console.log(rearrange(arr));

// 2-masala 
// function findUniquWords(str) {
//   let words = str.split(" ");
//   return [...new Set(words)];
// }

// let str = "apple banana apple orange banana orange grape";
// console.log(findUniquWords(str)); 

// 3-masala 
// function Word(words) {
// return words.reduce((longest, current) =>
//   current.length > longest.length ? current : longest
// );
// }

// let words = ["apple", "banana", "grapefruit", "kiwi"];
// console.log(Word(words));


// 4-masala 
// function repeatWord(word, n) {
//   return word.repeat(n);
// }
// console.log(repeatWord("salom", 3));

// 5-masala 
// function findCommonElements(arr1,arr2){
//   return arr1.filter(el => arr2.includes(el))
// }
// let arr1 = [1,2,3,4,5]
// let arr2 = [4,5,6,7,8]
// console.log(findCommonElements(arr1,arr2));
