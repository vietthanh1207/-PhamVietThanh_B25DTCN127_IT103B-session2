let tenSach = prompt("Nhập tên sách:");
let tacGia = prompt("Nhập tên tác giả:");
let namXuatBan = Number(prompt("Nhập năm xuất bản:"));

let namHienTai = new Date().getFullYear();

document.write("Tên sách: " + tenSach + "<br>");
document.write("Tác giả: " + tacGia + "<br>");
document.write("Năm xuất bản: " + namXuatBan + "<br>");

if (namXuatBan === namHienTai) {
  document.write("Đây là sách mới!");
} else if (namHienTai - namXuatBan <= 5) {
  document.write("Sách khá mới");
} else {
  document.write("Sách đã cũ");
}
