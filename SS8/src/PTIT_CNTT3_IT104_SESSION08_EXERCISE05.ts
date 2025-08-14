function findFirstDivisibleByTwo<T extends number>(arr: T[]): T | undefined {
    return arr.find(item => item % 2 === 0);
}

// Ví dụ sử dụng
console.log(findFirstDivisibleByTwo([1, 3, 5, 8, 10])); // Output: 8
console.log(findFirstDivisibleByTwo([1, 3, 5, 7]));     // Output: undefined
