const variable_1 = 10;
const variable_2 = "10";

console.log("sự khác nhau khi dùng ==", variable_1 == variable_2);
console.log("sự khác nhau khi dùng ===", variable_1 === variable_2);

//sự khác nhau giữa toán tử so sánh != và !==
console.log("khác nhau với toán tử !=",variable_1 !=variable_2);//false
//logic kiểm tra với !=
// 1. so sánh giá giá của hai biến ( không quan tâm đến kiểu dữ liệu) => lkucs này kết quả là true
// 2. phủ định lại kết quả trên !true => false
console.log("khác nhau với toán tử !==",variable_1 !==variable_2);//true

//toán tử and
//logic xử lý là duyệt từ trái sang phải, nếu khối bên trái đúng thì tiếp tục duyệt 
// duyệt đến lúc nào kết thúc thì trả về khối cuối cùng
const statement_1 = 5>2 && 10>5 && 0 && 10 && 5;
console.log("result_1",statement_1);

//toán tử OR
//logic xủa lý duyệt từ trái sang phải nếu chỉ cần mọt điều kiện đúng thì lấy chính khối đó
const statement_2 =  null || 4  || 5>2 || 4>3 || 10;
console.log("result_2",statement_2);

//câu lệnh rẽ nhánh 
// 1. nếu có 1 điều kiện
const myAge = 17;
if(myAge >= 18){
    console.log("đủ tuổi lái máy bay!");  
}
//2. nếu có 2 diều kiện
if(myAge >= 18){
    console.log("đủ tuổi lái máy bay!");  

}else{
    console.log("chưa đủ tuổi láy cj");
    
}


//3. có 3 điều kiện trỏ lên
// if(){

// }else if(){

// }else{

// }


//4.sử dụng switch-case
//Thường được sử dụng trong trường hợp bộ điều kiện là phép so sánh 1 biến  với 1 tập hợp các giá trị
//bài toán : nhập vào số để in ra thứ trong tuần
const day = "3";

switch (day) {
    case 2:
        console.log("thứ 2");       
        
        break;
    case 3:
        console.log("thứ 3");       
        
        break;
    case 4:
        console.log("thứ 4");       
        
        break;
    case 5:
        console.log("thứ 5");       
        
        break;
    case 6:
        console.log("thứ 6");       
        
        break;
    case 7:
        console.log("thứ 7");       
        
        break;
    case 8:
        console.log("Chủ nhật");       
        
        break;

    default:
        console.log("Giá trị không hợp lệ");        
        break;
}

//in ra tên quyền cho các trạng thái sau: admin (quản trị viên) , user (người dùng);
// customer ( khách hàng) , emloyee(nhân viên)
let role = prompt("vui lòng nhập tên quyền: ");
switch (role) {
    case "admin":
        console.log("Quản trị viên");        
        
        break;
    case "user":
        console.log("Người dùng");        
        
        break;
    case "customer":
        console.log("Khách hàng");        
        
        break;
    case "emloyee":
        console.log("Nhân viên");
        
        break;

    default:
        console.log("Tên quyên không hợp lệ! vui lòng nhập lại");
        
        break;

}
