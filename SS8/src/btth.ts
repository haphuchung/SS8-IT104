//các bước làm 
//b1: tạo class book 
class Book{
    id: number;
    title: string;
    author: string;
    year: number;
    constructor(id:number, title:string, author:string, year: number){
        this.id=id;
        this.title=title;
        this.author=author;
        this.year=year;
    }
}
//b2: tạo class library và các phương thức
class Library<T extends {id:number}>{
    books: T[]=[]; //tạo một bảng chứa danh sách cách quyển sách 
    //1. thêm sách vào thư viện
    addBook(book:T): void{
        this.books.push(book);
    }
    //2. tìm sách thei id, nếu có trả về sách, không có trả về undefined
    getBookId(id:number):T|undefined{
        return this.books.find(item=>item.id===id);
    }
    //3. xóa sách khỏi thư viện 
    removeBook(id:number):void{
        let index= this.books.findIndex(item=>item.id===id);
        if(index!=-1){
            let confirmDelete= confirm('bạn có chắc muốn xóa sách: ${this.books[index}.name] không?')
        }
    }
}
//b3: viết hàm triển 

