let tenSach = prompt("Nhập tên sách:");
let theLoai = prompt("Nhập thể loại sách:");
let tinhTrang = prompt("Nhập tình trạng sách (có sẵn / đã mượn):");

if (theLoai === "Khoa học" || theLoai === "Lịch sử") {
  if (tinhTrang === "có sẵn") {
    document.write("Sách này có sẵn trong thư viện");
  } else {
    document.write("Sách đã được mượn");
  }
} else if (theLoai === "Văn học" || theLoai === "Truyện") {
  document.write("Sách này có thể đọc giải trí");
}
