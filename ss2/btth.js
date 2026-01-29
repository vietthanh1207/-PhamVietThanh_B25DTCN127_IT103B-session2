let userName = prompt("Nhập tên người dùng:");
let role = prompt("Nhập vai trò (admin / student / guest):");
let balance = prompt("Nhập số dư tài khoản:");
let cardStatus = prompt("Trạng thái thẻ (true nếu hoạt động):");
let lateDays = prompt("Nhập số ngày quá hạn:");

role = role ? role.toLowerCase() : "";
balance = Number(balance);
lateDays = Number(lateDays);
cardStatus = cardStatus === "true";

let roleMessage = "";

switch (role) {
  case "admin":
    roleMessage = "Chào Admin, bạn có toàn quyền hệ thống";
    break;
  case "student":
    roleMessage = "Chào sinh viên, bạn có thể mượn sách";
    break;
  case "guest":
    roleMessage = "Chào khách, bạn chỉ có thể đọc tại chỗ";
    break;
  default:
    roleMessage = "Lỗi: Vai trò không hợp lệ!";
}

let borrowResult = "YÊU CẦU BỊ TỪ CHỐI";
let borrowReason = "";

if (!userName) {
  borrowReason = "Tên người dùng không hợp lệ";
} else if (role !== "admin" && role !== "student") {
  borrowReason = "Vai trò không được phép mượn sách";
} else if (balance <= 0) {
  borrowReason = "Số dư tài khoản không đủ";
} else if (!cardStatus) {
  borrowReason = "Thẻ thư viện đang bị khóa";
} else {
  borrowResult = "ĐƯỢC PHÉP MƯỢN SÁCH";
}

let fine = 0;
let returnStatus = "";

if (lateDays <= 0) {
  returnStatus = "Cảm ơn bạn đã trả đúng hạn";
} else if (lateDays <= 5) {
  fine = lateDays * 5000;
  returnStatus = `Quá hạn ${lateDays} ngày`;
} else if (lateDays <= 10) {
  fine = lateDays * 10000;
  returnStatus = `Quá hạn ${lateDays} ngày`;
} else {
  fine = 200000;
  returnStatus = `Quá hạn ${lateDays} ngày - TÀI KHOẢN BỊ KHÓA`;
}

console.log(`
--- HỆ THỐNG MƯỢN TRẢ ---

Người dùng: ${userName ? userName.toUpperCase() : "KHÔNG XÁC ĐỊNH"}

Quyền hạn: ${roleMessage}

Kết quả mượn: ${borrowResult}${borrowReason ? " (" + borrowReason + ")" : ""}

Tình trạng trả sách: ${returnStatus}

Tiền phạt: ${fine} VNĐ
`);
