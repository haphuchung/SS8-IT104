enum WeekDays {
    Monday = "Thứ Hai",
    Tuesday = "Thứ Ba",
    Wednesday = "Thứ Tư",
    Thursday = "Thứ Năm",
    Friday = "Thứ Sáu",
    Saturday = "Thứ Bảy",
    Sunday = "Chủ Nhật"
}

// Hàm generic để in ra tất cả giá trị của enum
function printEnumValues<T>(enumObj: T): void {
    for (const key in enumObj) {
        if (Object.prototype.hasOwnProperty.call(enumObj, key)) {
            console.log(enumObj[key as keyof T]);
        }
    }
}

// Gọi hàm để in ra các ngày trong tuần
printEnumValues(WeekDays);
