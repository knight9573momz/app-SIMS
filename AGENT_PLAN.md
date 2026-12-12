# KẾ HOẠCH TÍCH HỢP FRONTEND MỚI (STITCH) VÀO DỰ ÁN ASP.NET CORE MVC

## 📌 BỐI CẢNH DỰ ÁN
- **Đường dẫn Local:** `D:\SE08203-ASP-NET-MVC`
- **Kiến trúc:** ASP.NET Core MVC (Layered Architecture: Domain, Application, Infrastructure, Web).
- **Nhiệm vụ:** Thay thế toàn bộ giao diện cũ (Bootstrap template) bằng giao diện mới được thiết kế từ Stitch (Glassmorphism, Top Header Navbar, Dark Mode).
- **Tài nguyên FE mới:** Sẽ được cung cấp dưới dạng các file `.html`, `site.css`, `site.js`.

## 🚫 QUY TẮC BẤT KHẢ XÂM PHẠM (GOLDEN RULES)
1. **TUYỆT ĐỐI KHÔNG SỬA CODE BACKEND (.cs):** Không sửa `Controllers`, `Models`, `Entities`, `Services`, `Repositories`. Nếu View báo lỗi thiếu property, hãy sửa tên property trong View cho khớp với Model, **không** sửa Model.
2. **CHỈ LÀM VIỆC VỚI:** Thư mục `Views/` (các file `.cshtml`), `wwwroot/css/`, và `wwwroot/js/`.
3. **BẢO TOÀN GIAO DIỆN:** Giữ nguyên các class CSS, cấu trúc HTML, hiệu ứng Glassmorphism của Stitch. Không tự ý đổi màu sắc hay layout.

---

## 🛠️ QUY TRÌNH THỰC HIỆN TỪNG BƯỚC (STEP-BY-STEP)

### BƯỚC 1: Cài đặt Assets Tĩnh (Static Assets)
1. Ghi đè toàn bộ nội dung file `site.css` (từ Stitch) vào `wwwroot/css/site.css`.
2. Ghi đè toàn bộ nội dung file `site.js` (từ Stitch) vào `wwwroot/js/site.js`.
3. Mở `Views/Shared/_Layout.cshtml`:
   - Xóa toàn bộ layout cũ.
   - Dán cấu trúc Header Navbar (từ `design-system.html` hoặc `dashboard.html`) vào.
   - Tích hợp logic phân quyền (Role-based UI) vào Header: Dùng `@if (User.Identity.IsAuthenticated)` và `@if (User.IsInRole("Admin"))` để ẩn/hiện các menu (Students, Courses, Grades...).
   - Thêm nút Dark Mode Toggle (class/id phải khớp với `site.js`).
   - Chèn `@RenderBody()` vào thẻ `<main>`.
   - Chèn `@await RenderSectionAsync("Scripts", required: false)` ở cuối trang.

### BƯỚC 2: Chuyển đổi Trang Đăng nhập (Login)
- File đích: `Views/Account/Login.cshtml` (hoặc controller tương ứng).
- Dán HTML từ `login.html`. Bỏ Header (đặt `Layout = null;` ở đầu file).
- Chuyển form: `<form asp-action="Login" asp-controller="Account" method="post">`.
- Thêm `@Html.AntiForgeryToken()`.
- Map input: `<input asp-for="Username" class="..." />`.
- Thêm validation: `<span asp-validation-for="Username" class="text-danger"></span>`.

### BƯỚC 3: Chuyển đổi Dashboard
- File đích: `Views/Home/Index.cshtml` hoặc `Views/Dashboard/Index.cshtml`.
- Dán HTML từ `dashboard.html`.
- Map các con số KPI (Total Students, Total Courses...) bằng Razor syntax `@Model.TotalStudents` dựa trên ViewModel thực tế của Controller.

### BƯỚC 4: Chuyển đổi màn hình Danh sách (List Views)
- Áp dụng cho: `Views/Students/Index.cshtml`, `Views/Courses/Index.cshtml`, `Views/Grades/Index.cshtml`.
- Dán HTML từ `student-list.html`, `course-list.html`, v.v.
- Thêm `@model IEnumerable<Tên_Model_Thực_Tế>` ở đầu file.
- Thay thế `<tbody>`:
```html
<tbody>
    @if (!Model.Any()) {
        <!-- Code HTML Empty State của Stitch -->
    } else {
        @foreach (var item in Model) {
            <tr>
                <td>@item.StudentId</td>
                <!-- Map các cột -->
                <td>
                    <a asp-action="Edit" asp-route-id="@item.Id" class="...">Edit</a>
                </td>
            </tr>
        }
    }
</tbody>
BƯỚC 5: Chuyển đổi màn hình Form (Create / Edit)
Áp dụng cho: student-create.html, course-detail.html, enrollment.html.

Dán HTML từ Stitch.

Map form: <form asp-action="Create" method="post">. Thêm @Html.AntiForgeryToken().

Map input (Cực kỳ quan trọng):

<input name="..."> -> <input asp-for="PropertyName" class="..."> (Giữ nguyên class CSS).

<select> -> <select asp-for="PropertyName" asp-items="ViewBag.Ten_ViewBag_Thuc_Te" class="...">. (Đọc Controller để biết tên ViewBag chính xác).

Ô Readonly (Điểm tổng): <input asp-for="TotalScore" readonly class="..." />.

Thêm validation ngay dưới mỗi input: <span asp-validation-for="PropertyName" class="text-danger"></span>.

BƯỚC 6: Các màn hình còn lại
Chuyển đổi student-detail.html -> Views/Students/Details.cshtml.

Chuyển đổi reports.html -> Views/Reports/Index.cshtml.

(Bỏ qua design-system.html).

BƯỚC 7: Build & Sửa lỗi
Chạy dotnet build.

Nếu có lỗi do View không tìm thấy Property trong Model (VD: @item.FullName không tồn tại), mở file Entity/DTO trong project lên xem tên thật là gì (VD: @item.Name) và sửa lại View cho khớp.

🚀 HÀNH ĐỘNG BẮT ĐẦU
Hãy xác nhận bạn đã hiểu rõ quy tắc.
Sau đó, yêu cầu tôi cung cấp nội dung file site.css để bắt đầu Bước 1.

text

---

### 💡 Mẹo chạy cho bạn (Để Agent làm không bị lỗi):

Khi Agent chạy đến **Bước 4** và **Bước 5**, nó sẽ cần biết cấu trúc Model thật của bạn (ví dụ: file `Student.cs` có cột tên là `FullName` hay `Name`?). 

Nếu bạn dùng Cursor hoặc Roo Code, nó có khả năng tự đọc file. Nhưng để chắc chắn 100%, ngay khi nó hỏi, bạn chỉ cần gõ:
> *"Mày tự mở file `SIMS.Domain/Entities/Student.cs` và `SIMS.Application/DTOs/` ra mà đọc, map cho chuẩn vào"*.

Chúc bạn chạy Agent thành công! Nếu Agent báo lỗi lạ ở phần nào, cứ copy lỗi đó gửi lại đây mình xem cho.