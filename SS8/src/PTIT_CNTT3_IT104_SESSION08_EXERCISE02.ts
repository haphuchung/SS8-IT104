function checkBoolean<T extends boolean>(value: T): void {
    if (value) {
        console.log("Xin chào");
    } else {
        console.log("Tạm biệt");
    }
}

// Khai báo biến kiểu boolean
let isGreeting: boolean = true;

// Gọi hàm với biến boolean
checkBoolean(isGreeting);

// Thử với giá trị false
checkBoolean(false);
