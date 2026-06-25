// Q1

let arr = [1, 2, 3, 4, 5];

let product = 1;

for (let i = 0; i < arr.length; i++) {
    product *= arr[i];
}

console.log(product);

// Q2

let arr = [1, 2, 3, 4, 5];

let sum = 0;

for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}

console.log(sum);

// Q3

let arr = [3, 3, 1, 2];
let K = 3;

let count = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] == K) {
        count++;
    }
}

console.log(count);

// Q4

let arr = [1, 2, 3, 4, 5, 6, 7];

let even = 0;
let odd = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 == 0) {
        even += arr[i];
    } else {
        odd += arr[i];
    }
}

console.log(even, odd);

// Q5

let arr = [1, 2, 3, 4, 5];
let num = 2;

let found = false;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] == num) {
        found = true;
        break;
    }
}

if (found) {
    console.log("YES");
} else {
    console.log("NO");
}

// Q6

let age = [11, 23, 3, 45, 72, 68];

let result = [];

for (let i = 0; i < age.length; i++) {
    if (age[i] >= 18) {
        result.push(age[i]);
    }
}

console.log(result);

// Q7

let arr = [1, 2, 3, 4, 5];

for (let i = 0; i < arr.length; i++) {
    arr[i] = arr[i] + 1;
}

console.log(arr);

// Q8

let marks = [13, 89, 45, 98, 67, 45, 54];

let pass = true;

for (let i = 0; i < marks.length; i++) {
    if (marks[i] < 32) {
        pass = false;
        break;
    }
}

if (pass) {
    console.log("YES");
} else {
    console.log("NO");
}

// Q9

let arr = [3, 2, 4, 1, 2, 3];

let unique = 0;

for (let i = 0; i < arr.length; i++) {

    let count = 0;

    for (let j = 0; j < arr.length; j++) {
        if (arr[i] == arr[j]) {
            count++;
        }
    }

    if (count == 1) {
        unique++;
    }
}

console.log(unique);

// Q10

let arr = [33, 11, 44, 66, 22, 77];

let min = arr[0];
let max = arr[0];

for (let i = 1; i < arr.length; i++) {

    if (arr[i] < min) {
        min = arr[i];
    }

    if (arr[i] > max) {
        max = arr[i];
    }
}

console.log(min, max);