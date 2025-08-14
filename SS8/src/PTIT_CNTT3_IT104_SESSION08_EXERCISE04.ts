function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

// Ví dụ sử dụng
const person = { name: "An", age: 25 };
const job = { title: "Developer", salary: 2000 };

const merged = mergeObjects(person, job);

console.log(merged);

