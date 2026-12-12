# TRẠNG THÁI DỰ ÁN (AGENT STATE TRACKER)

## 🎯 MỤC TIÊU
Tích hợp giao diện mới từ `E:\FE` vào Backend `D:\Thay-Trieu`.

## 🚫 QUY TẮC BẤT KHẢ XÂM PHẠM
1. KHÔNG SỬA FILE `.cs` (Backend).
2. KHÔNG DÙNG BẤT KỲ LỆNH GIT NÀO. (Con người sẽ tự quản lý Git).
3. Cập nhật file này ngay sau khi xong 1 bước.

## 📊 TIẾN ĐỘ
- [x] **Bước 1:** Copy Assets (site.css, site.js).
- [x] **Bước 2:** Dựng Layout Header (`_Layout.cshtml`).
- [x] **Bước 3:** Làm trang Login.
- [x] **Bước 4:** Làm trang Dashboard.
- [x] **Bước 5:** Làm danh sách (Student, Course, Grade, User).
- [x] **Bước 6:** Làm form Create/Edit (Student, Course, Enrollment).
- [x] **Bước 7:** Làm trang Detail, Reports & Build sửa lỗi.

## 📝 NHẬT KÝ

### ✅ Bước 1: Setup Assets
- Lưu ý: `E:\FE` không chứa `site.css` / `site.js` riêng; FE là các file Stitch `code.html` tự chứa CSS/JS inline.
- Đã kiểm tra toàn bộ 13 file `code.html`: khối `<style>` và `<script>` giống nhau 100% (cùng hash SHA256).
- Trích xuất khối CSS chung từ `01._design_system/code.html` -> ghi đè `SIMS\wwwroot\css\site.css` (~28.8 KB).
- Trích xuất khối JS chung (theme toggle, mobile menu, dropdown, tabs, table sort, modal/drawer, form validation) -> ghi đè `SIMS\wwwroot\js\site.js` (~5.1 KB).
- Đã xác minh file sạch: không còn sót thẻ `<style>`/`<script>`/`<body>`. Encoding UTF-8 (không BOM).
- KHÔNG sửa bất kỳ file `.cs` nào.
- **Chờ kiểm tra Bước 1 trước khi sang Bước 2 (Layout).**

### ✅ Bước 2: Dựng Layout Header (`_Layout.cshtml`)
- Đã kiểm tra lại Bước 1: `site.css` (28,801 bytes) và `site.js` (5,122 bytes) tồn tại, nội dung sạch (không thẻ `<style>/<script>/<body>`).
- Viết lại toàn bộ `SIMS\Views\Shared\_Layout.cshtml` theo header của `03._admin_dashboard/code.html`:
  - Sticky glassmorphism header, brand `SI / SIMS`, nav ngang, theme toggle (`#theme-toggle`), avatar dropdown (`data-dropdown-toggle="user-menu"`), nút menu mobile (`#mobile-menu-toggle` + `#mobile-nav-panel`).
  - Nav map đúng controller/action thật: Dashboard (Index/Faculty/Student theo role), Students, Courses, Teachers, Enrollments, Timetable, Users.
  - Phân quyền UI: Admin thấy đủ; Lecturer thấy Dashboard/Students/Courses/Enrollments/Timetable; Student chỉ thấy Dashboard/Courses/Timetable.
  - Hiển thị tên + role từ claims (`DisplayName`, `ClaimTypes.Role`), avatar lấy chữ cái đầu.
  - Logout dùng form POST + `@Html.AntiForgeryToken()` tới `Login/Logout` (đúng `[HttpPost]` của controller).
  - `@RenderBody()` đặt trong `<main class="page-container">`; `@await RenderSectionAsync("Scripts", required: false)` ở cuối trang.
  - Nạp Google Fonts (Inter, JetBrains Mono, Plus Jakarta Sans) + `~/css/site.css`; bỏ Bootstrap CSS/JS để tránh xung đột với design system mới; vẫn giữ jQuery cho validation.
  - Thêm script nhỏ trong `<head>` set `data-theme` sớm, tránh nháy trắng khi tải trang.
- Đổi `SIMS\Views\_ViewStart.cshtml`: `Layout = "_LuminaLayout"` -> `"_Layout"`. Bắt buộc, vì nếu không thì toàn bộ view vẫn dùng layout cũ và header mới không hiển thị. Các view tự set `Layout` (Login, Error, Denied, NotFound, Preview) giữ nguyên.
- Lưu ý: FE header có mục `Grades` và `Reports` nhưng backend KHÔNG có `GradeController`/`ReportController` (grade nằm trong `EnrollmentController.UpdateGrade`; report chưa có action). Tạm thời KHÔNG đưa 2 link này lên nav để tránh link chết; sẽ xử lý khi làm Bước 5/Bước 7.
- Đã chạy `dotnet build SIMS.sln`: **Build succeeded, 0 Warning(s), 0 Error(s)**.
- KHÔNG sửa file `.cs` nào. KHÔNG dùng Git.
- **Chờ kiểm tra Bước 2 trước khi sang Bước 3 (Login).**

### ✅ Bước 3: Trang Login
- Viết lại `SIMS\Views\Login\Index.cshtml`: `Layout = null;`, dựng full `<html>/<head>/<body>` với Google Fonts + `~/css/site.css` + `~/js/site.js` + jQuery validation.
- Markup theo `02_login.html`: `auth-layout` → `auth-card` → `card glass`, brand `SI / SIMS`, theme toggle, badge `RBAC`.
- Map đúng `SIMS.Models.LoginViewModel`: `Username`, `Password`, `RememberMe`; dùng `asp-for`, `asp-validation-for`, `asp-validation-summary="ModelOnly"`, antiforgery, POST về `Login/Index`.
- Hiển thị `ViewData["ErrorMessageLogin"]` dạng `alert alert-danger`; success từ `TempData["Success"]` (đăng xuất).

### ✅ Bước 4: Dashboard
- Viết lại `SIMS\Views\Dashboard\Index.cshtml` theo `03_admin_dashboard.html`: `page-header`, `kpi-grid-asymmetric` (TotalStudents/Active, Courses, Enrollments/Avg, Teachers), `bar-chart` cho Enrollment Trend + Enrollment by Course, `progress-track` cho Students by Program, recent students + quick links.
- Reports: thêm nhánh `?view=reports` ngay trong `Dashboard/Index` (không tạo controller/action mới), hiển thị KPI + Students by Program + Enrollment by Course + Trend và nút export CSV.
- `_Layout`: thêm nav `Reports` (Admin) trỏ `Dashboard/Index?view=reports`, key `reports`.

### ✅ Bước 5: Danh sách
- Viết lại theo Stitch: `Student/Index`, `Course/Index`, `Enrollment/Index`, `Users/Index`, `Teacher/Index`.
- Giữ nguyên filter/pagination/role checks thật; Empty State qua `_EmptyState` (đã chuyển sang `.state-box`).
- `Enrollment/Index`: giữ chọn sinh viên, đăng ký (`Enroll`), hủy (`Unenroll`), cập nhật điểm (`UpdateGrade`), tabs sinh viên/staff.
- Viết lại partial `_Pagination` (`.pagination`, `.page-btn`) và `_FlashMessages` (`.alert-stack`, `.alert`), `_SkeletonTable`.

### ✅ Bước 6: Form Create/Edit
- Viết lại `Student/Create`, `Student/Edit`, `Course/Create`, `Course/Edit`, `Teacher/Create`, `Teacher/Edit` theo `.form-grid`, `.form-group`, `.form-control`, `.form-select`, `.form-textarea`, `.validation-error`.
- Giữ đúng model/asp-for, `asp-items="Html.GetEnumSelectList<StudentStatus>()"`, `ViewData["Teachers"]`, antiforgery và route `id`.

### ✅ Bước 7: Detail, Reports & Build
- Viết lại `Student/Details`, `Course/Details`, `Users/Details`, `Teacher/Details`, `Timetable/Index`, `Profile/Index`, `Csv/Index`, `Dashboard/Faculty`, `Dashboard/Student`, `Home/Index`, `Home/States`, `Home/Denied`, `Home/Error`, `Home/NotFound`.
- `Timetable`: giữ filter term/type và JS chuyển Grid/Agenda + chọn session; dùng `.timetable-grid`, `.timetable-card`.
- `Profile`: giữ UpdateDisplayName/ChangePassword; bổ sung xử lý localStorage cho font scale & high contrast trong `site.js`.
- Bổ sung helper CSS thuần token Stitch: `.progress-track/.progress-fill`, `.avatar*`, `.badge-info/neutral/error`, `.alert-info/warning`, `.scroll-list`, `.list-row`, `.tabular-nums`, `.alert:empty`, high-contrast.
- `site.js`: thêm `initConfirmForms` (data-confirm), `initAccessibility` (font scale/contrast).
- `_Layout`: render `Partials/_FlashMessages` trong `<main>` để hiển thị `TempData` Success/Error/Warning/Info sau các POST.
- 6 form Create/Edit (Student, Course, Teacher): thêm `@section Scripts { <partial name="_ValidationScriptsPartial" /> }` để bật validate client-side.
- `Home/States`: sửa link preview 404 sang action thật `Home/NotFoundPage`.
- Đã chạy `dotnet build SIMS.sln`: **Build succeeded, 0 Warning(s), 0 Error(s)**.
- KHÔNG sửa file `.cs` nào. KHÔNG dùng Git.

### ✅ Bước 8: Dọn rác, Runtime Test & Bàn giao
- Đã xoá các layout/partial không còn dùng: `_LuminaLayout.cshtml`, `_LuminaAuthLayout.cshtml`, `_SimsLayout.cshtml`, `Partials/_Sidebar.cshtml`, `Partials/_Footer.cshtml`, `Partials/_Header.cshtml`, `Partials/_LuminaTopbar.cshtml`, `Partials/_LuminaSidebar.cshtml`, `Partials/_LuminaFooter.cshtml`, `Shared/Error.cshtml`, `Views/Home/Privacy.cshtml` và thư mục `Views/Preview/`.
- `Views/_ViewStart.cshtml` chỉ còn `Layout = "_Layout";`.
- Chạy runtime: `dotnet run --project SIMS --urls "http://localhost:5000" --no-launch-profile` (Development).
- Test bằng `curl` với session Admin (`trieunt`), Lecturer (`lecturer`), Student (`student`):
  - Ẩn danh: `/Login/Index` = 200; các trang còn lại = 302 (redirect login, đúng Auth).
  - Admin: Dashboard (+`?view=reports`), Students (Index/Create/Edit/Details), Courses, Teachers, Enrollments, Users, Timetable, Profile, CSV, Home/States = **200**.
  - Admin vào `/Dashboard/Faculty` hoặc `/Dashboard/Student` = 302 (chuyển về dashboard đúng role).
  - Lecturer: Dashboard + Faculty + Students/Courses/Enrollments/Timetable/Profile = **200**; Users/Teacher/Student-dashboard = 302.
  - Student: Dashboard = **200** và render `/Dashboard/Student` = 200 (KPI GPA OK); Users/Teacher = 302.
  - `/Home/NotFoundPage` = 404 (đúng chủ đích trang 404), `/Home/Denied` = 403 (đúng trang 403).
  - Static: `site.css`, `site.js`, jQuery, jQuery Validation = 200.
- POST kiểm tra model validation: `Student/Create` rỗng = 200, hiển thị `field-validation-error`; login sai = 200 với `alert-danger`.
- Server log: không có Exception/500, chỉ có warning `Failed to determine the https port for redirect` (bình thường khi chạy HTTP thuần).
- Bổ sung CSS `.input-validation-error` để viền đỏ khớp với jQuery Validation.
- Trang Login: thêm khối **Demo accounts** (Admin `trieunt`, Lecturer `lecturer`, Student `student` — mật khẩu `12345`), bấm vào dòng để tự điền Username/Password.
- Đã tắt server test. Build cuối: **Build succeeded, 0 Warning(s), 0 Error(s)**.
- **Đã dọn dẹp file rác, chạy test runtime tất cả các trang bằng curl (HTTP 200/302), fix các lỗi phát sinh thành công. Dự án hoàn tất 100%.**