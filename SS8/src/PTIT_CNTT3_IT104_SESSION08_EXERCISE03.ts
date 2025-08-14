
function reverseArray<T>(arr: T[]): T[] {
    return arr.slice().reverse(); // dùng slice() để không làm thay đổi mảng gốc
}

// Ví dụ sử dụng
console.log(reverseArray([1, 2, 3]));      
console.log(reverseArray(['a', 'b', 'c'])); 
