// JS problem - 1
const reversString = () => {
  const input = "hallo";
  const result = input.split("").reverse().join("");
  // console.log(result)
};
reversString();

// JS Problem - 2
const vowels = (str) => {
  const vowel = "aeiouAEIOU";
  const filter = str.split("").filter((v) => vowel.includes(v));
  const result = filter.length;
  // console.log(result)
};
vowels("WeAreHadi");

// JS Problem - 3
const palindrome = (str) => {
  const reverse = str.split("").reverse().join("");
  const result = str === reverse;
  // console.log(result)
};
palindrome("madam");

// JS Problem - 4
const number = [44, 1, 2, 3, 4, 5, 6];
const maxNumber = (num) => {
  let max = 0;
  for (const n of num) {
    if (n > max) {
      max = n;
    }
  }
  // console.log(max)
};
maxNumber(number);

// JS Problem - 5
const array = [1, 3, 3, 4, 5, 6, 6];
const duplicateNumber = (array) => {
  let nonDuplicate = [];
  for (const arr of array) {
    if (!nonDuplicate.includes(arr)) {
      nonDuplicate.push(arr);
    }
  }
  // console.log(nonDuplicate)
};
duplicateNumber(array);

// JS Problem - 6
const numbers = [1, 2, 3, 4, 5];
const sumOfNumbers = (numbers) => {
  let sum = 0;
  for (const s of numbers) {
    sum = sum + s;
  }
  // console.log(sum)
};
sumOfNumbers(numbers);

// JS Problem - 7
const evenNum = [1, 2, 3, 4, 5, 6, 7];
const evenNumber = (evenNum) => {
  let even = [];
  for (const e of evenNum) {
    if (e % 2 === 0) {
      even.push(e);
    }
  }
  // console.log(even)
};
evenNumber(evenNum);

// JS Problem - 8
const capitalize = (cap) => {
  let words = cap.split(" ");
  let capitalLetter = [];

  for (const word of words) {
    const uppercase = word[0].toUpperCase() + word.slice(1);
    capitalLetter.push(uppercase);
  }
  const result = capitalLetter.join(" ");
  // console.log(result)
};
capitalize("hallo world");

// JS Problem - 9
const factorialNumber = (n) => {
  let result = 1;
  for (i = 1; i <= n; i++) {
    result = result * i;
  }
  // console.log(result)
};
factorialNumber(4);



// JS Problem - 10
const pingPong = (n) => {
  for (i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else console.log(i);
  }
};
pingPong(15);
