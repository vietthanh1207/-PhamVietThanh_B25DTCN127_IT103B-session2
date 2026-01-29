let soLuongSach = Number(prompt("Nhập số lượng sách trong thư viện:"));

if (soLuongSach < 10) {
  document.write("Thư viện có ít sách");
} else if (soLuongSach <= 20) {
  document.write("Thư viện có số lượng sách vừa đủ");
} else {
  document.write("Thư viện có nhiều sách");
}
