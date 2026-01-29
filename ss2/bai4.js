let tenSach = prompt("Nhập tên sách:");
let tenNguoiMuon = prompt("Nhập tên người mượn:");
let mucDoYeuThich = Number(prompt("Nhập mức độ yêu thích (1 - 5):"));

if (mucDoYeuThich === 5 || mucDoYeuThich === 4) {
  document.write("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
} else if (mucDoYeuThich === 3) {
  document.write("Sách này khá ổn, có thể mượn");
} else {
  document.write("Sách này bạn có thể cân nhắc mượn lại sau");
}
