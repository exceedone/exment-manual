# Quy trình cho đến khi bắt đầu sử dụng
Đây là quy trình từ lúc cài Exment đến lúc bắt đầu dùng trong công việc.  
Ai làm gì được tóm tắt theo từng vai trò.

![Quy trình cho đến khi bắt đầu sử dụng: 1 Cài đặt, 2 Thiết lập ban đầu, 3 Bảng và cột, 4 Người dùng và quyền, 5 Sử dụng](img/start_flow/fig-start-flow.webp)

Thứ tự thực hiện là: cài đặt, thiết lập ban đầu, tạo bảng và cột, thiết lập người dùng và quyền, rồi đăng ký dữ liệu và sử dụng. Bạn cũng có thể thêm bảng và cột cùng lúc bằng mẫu (template). Chỉ khi cần, nhà phát triển mới thêm chức năng bằng plugin.

### Vai trò
Những người liên quan đến Exment có 4 vai trò sau. Người phụ trách của từng vai trò thực hiện các thiết lập của Exment.  
※Tùy theo công ty, một người có thể giữ nhiều vai trò, ví dụ người phụ trách hạ tầng đồng thời là quản trị viên.

- ##### Người phụ trách hạ tầng  
→Người làm các việc liên quan đến máy chủ, như cài đặt Exment lên máy chủ và cập nhật

- ##### Quản trị viên  
→Người thiết lập để dùng được Exment, như thiết lập ban đầu sau khi cài đặt, thêm bảng và cột

- ##### Người dùng (người dùng thông thường)  
→Người dùng các bảng do quản trị viên chuẩn bị để đăng ký, chỉnh sửa và xóa dữ liệu

- ##### Nhà phát triển  
→Người phát triển để mở rộng Exment khi cần chức năng đặc biệt, ví dụ khi dùng plugin  

### Các bước

#### 【Người phụ trách hạ tầng】
- [Cài đặt](/vi/quickstart)  
Cài đặt Exment lên máy chủ.  

- [Cập nhật](/vi/update)  
Khi Exment có phiên bản mới, đăng nhập vào máy chủ và cập nhật.  

#### 【Quản trị viên】
1. [Thiết lập ban đầu](/vi/first_setting): ngay sau khi cài đặt, đăng ký các mục cần thiết như tên trang và ID đăng nhập của quản trị viên đầu tiên.
2. Tạo bảng. Hãy chọn một trong hai cách.
    - Dùng [template](/vi/template) để thêm nhiều bảng tùy chỉnh và cột tùy chỉnh cùng lúc.
    - Tự tạo [bảng tùy chỉnh](/vi/table) (ví dụ "Khách hàng") và [cột tùy chỉnh](/vi/column) (ví dụ "Tên khách hàng") theo công việc của mình.
3. Nhập 1 dữ liệu để thử. Nếu mới bắt đầu, hãy làm theo [Ví dụ: tạo bảng khách hàng](/vi/table?id=example-customer-table), từ tạo bảng đến đăng ký dữ liệu đầu tiên.
4. Khi cần, điều chỉnh màn hình nhập ([form tùy chỉnh](/vi/form)) và danh sách ([view tùy chỉnh](/vi/view)), rồi dùng [tìm kiếm](/vi/search) để kiểm tra xem có tìm được dữ liệu không.
5. [Nhập dữ liệu](/vi/data_import_export): nếu có dữ liệu Excel hoặc CSV, hãy đưa vào cùng lúc.
6. [Vai trò / Quyền](/vi/permission): quyết định ai được xem và chỉnh sửa bảng nào.
7. [Người dùng / Người dùng đăng nhập](/vi/user): đăng ký người sử dụng và cho họ đăng nhập được.
8. [Nhóm vai trò](/vi/role_group): thiết lập các quyền đã quyết định và đăng ký người dùng.
9. [Menu](/vi/menu): dùng khi muốn chia menu bên trái theo nhóm. Nếu khi tạo bảng đã đặt "Thêm vào menu" thành YES thì không cần thêm bảng lần nữa.

#### 【Người dùng (người dùng thông thường)】
- [Dữ liệu](/vi/data)  
Thêm, cập nhật, xem và xóa dữ liệu trong các bảng tùy chỉnh do quản trị viên thiết lập.  

- [Tìm kiếm](/vi/search)  
Tìm dữ liệu đã đăng ký một cách dễ dàng.  


#### 【Nhà phát triển】
- [Plugin](/vi/plugin_quickstart)  
Khi cần mở rộng chức năng của Exment, bạn tải plugin lên để thêm chức năng.

## Trang tiếp theo
- Nếu chưa cài đặt: [Cài đặt](/vi/quickstart)
- Nếu đã cài đặt xong: [Thiết lập ban đầu](/vi/first_setting)
