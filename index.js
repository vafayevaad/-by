// 1-masala

// function findClosestPair(arr, R) {
//   let count = Infinity
//   let result = []

//   for (let i = 0; i < arr.length - 1; i++) {
//     let sum = arr[i] + arr[i + 1]
//     let num = Math.abs(R - sum)

//     if (num < count) {
//       count = num
//       result = [arr[i], arr[i + 1]]
//     }
//   }
//   return result
// }
// console.log(findClosestPair([34, 62, 11, 22, 2, 4], 23));

// 2-masala

// function replaceEvens(arr) {
//   let result = arr.find(n => n % 2 === 0) 

//   if (result === undefined) return arr
//   return arr.map(n => n % 2 === 0 ? n + result : n)
// }
// console.log(replaceEvens([1, 4, 5, 2, 33, 1, 8, 22]));


// 3-masala

// function replaceOdds(arr) {
//   let count = null
//   for (let i = arr.length - 1; i >= 0; i--) {
//     if (arr[i] % 2 !== 0) {
//       count = arr[i]
//       break
//     }
//   }
//   if (count === null) return arr
//   return arr.map(n => n % 2 !== 0 ? n + count : n)
// }
// console.log(replaceOdds([2, 55, 2, 21, 44, 3]));


// 4-masala

// function swapMinMax(arr) {
//   let result = [...arr]
//   let max = result.indexOf(Math.max(...result))
//   let min = result.indexOf(Math.min(...result))

//   let temp = result[min]
//   result[min] = result[max]
//   result[max] = temp

//   return result
// }
// console.log(swapMinMax([23, 43, 12, 56, 64]));

// 5-masala

// function zeroMiddle(arr) {
  //  let result = [...arr]
  //  let min = Math.min(...result)
  //  let max = Math.max(...result)

  //  let minIn = result.indexOf(min)
  //  let maxIn = result.indexOf(max)

  //  let start = Math.min(minIn, maxIn) + 1 
  //  let end = Math.max(minIn, maxIn) 

//    for (let i = start; i < end; i++) {
//       result[i] = 0 
//    }
//    return result
// }
// console.log(zeroMiddle([2, 54, 4, 11, 1, 34, 11]));

// 6-masala

// function reverseMiddle(arr) {
//    let min = Math.min(...arr)
//    let max = Math.max(...arr)

//    let minIn = arr.indexOf(min)
//    let maxIn = arr.indexOf(max)

//    let start = Math.min(minIn, maxIn) 
//    let end = Math.max(minIn, maxIn) 

//    let before = arr.slice(0, start)
//    let middle = arr.slice(start, end + 1).reverse()
//    let after = arr.slice(end + 1)

//    return [...before, ...middle, ...after]
// }
// console.log(reverseMiddle([1, 3, 5, 9, 2, 6]));

// 7-masala

// function removeNumber(arr, k) {
//   return arr.filter((_, index) => index !== k)
// }
// console.log(removeNumber([54, 23, 65, 12], 1));

// 8-masala

// function removeDuplicate(arr) {
//   return arr.filter((item, index) => item !== arr[index + 1]);
// }
// console.log(removeDuplicate([12, 43, 23, 54, 12]));

// 9-masala

// function threeElements(arr) {
//   let result = []
//   arr.forEach(item => {
//     let count = arr.filter(el => el === item).length
//     if (count >= 3 && !result.includes(item)) {
//       result.push(item)
//     }
//   })
//   return result.sort((a, b) => arr.includes(a) - arr.indexOf(b))
// } 
// console.log(threeElements([12, 12, 44, 54, 44, 44, 2, 2]));

// 10-masala

// function arrayIndexSum(arr) {
//   let sum = 0
//   arr.forEach((item, index) => {
//     if (index % 2 === 0) {
//       sum += index
//     }
//   })
//   return sum
// }
// console.log(arrayIndexSum([2, 43, 53, 23, 22, 7, 8, 10]));
