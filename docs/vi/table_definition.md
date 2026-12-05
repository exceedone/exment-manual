# Định nghĩa bảng cơ sở dữ liệu
Đây là định nghĩa các bảng cơ sở dữ liệu mà Exment sử dụng. Trang này dành cho người phát triển và người xem trực tiếp cơ sở dữ liệu.  
Với từng bảng, trang này ghi định nghĩa các cột (định nghĩa bảng) và thông tin INDEX. "Các cài đặt tùy chọn" là danh sách các khóa được lưu trong cột options, v.v.

※ Trang này đang được cập nhật dần.

## admin_menu
Bảng quản lý menu hiển thị ở thanh bên.  
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| parent_id| 0| NO| int(11)| | | ID của cấp cha|
| order| 0| NO| int(11)| | | Thứ tự sắp xếp|
| title| | NO| varchar(50)| | | Tên hiển thị menu|
| icon| | NO| varchar(50)| | | Biểu tượng|
| uri| NULL| YES| varchar(2000)| | | URI|
| options| NULL| YES| longtext| | | Các tùy chọn|
| permission| NULL| YES| varchar(255)| | | (chưa dùng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| menu_type| | NO| varchar(255)| | | Loại menu|
| menu_name| NULL| YES| varchar(255)| | | Tên menu|
| menu_target| NULL| YES| varchar(255)| | | Đối tượng|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## admin_operation_log
Bảng lưu nhật ký thao tác.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| user_id| | NO| int(11)| MUL| | ID người dùng|
| path| | NO| varchar(255)| | | Đường dẫn đã truy cập|
| method| | NO| varchar(10)| | | Phương thức thực hiện|
| ip| | NO| varchar(255)| | | Địa chỉ IP|
| input| | NO| text| | | Thông tin nhập / truy vấn|
| created_at| NULL| YES| timestamp| MUL| | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| admin_operation_log_created_at_index| created_at| | |
| admin_operation_log_user_id_index| user_id| | |
| PRIMARY| id| UNIQUE| |

## api_rate_raises
Bảng quản lý việc nâng tạm thời giới hạn số lần gọi API.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| target_type| | NO| varchar(16)| | | Loại đối tượng (user, client)|
| target_id| | NO| varchar(100)| | | ID người dùng hoặc API client|
| per_minute| | NO| int(10) unsigned| | | Số lần mỗi phút|
| expires_at| | NO| datetime| MUL| | Ngày giờ hết hạn|
| reason| NULL| YES| varchar(1000)| | | Lý do|
| created_user_id| NULL| YES| bigint(20) unsigned| | | ID người tạo|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| api_rate_raises_expires_at_index| expires_at| | |

## audit_reports
Bảng lưu thông tin các báo cáo kiểm toán IT (PDF) đã tạo.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| period_from| | NO| date| | | Kỳ (từ)|
| period_to| | NO| date| | | Kỳ (đến)|
| source| | NO| varchar(16)| | | Nguồn (page, schedule)|
| sha256| | NO| char(64)| MUL| | SHA-256 của tệp|
| size| 0| NO| int(10) unsigned| | | Kích thước (byte)|
| file| NULL| YES| varchar(128)| | | Tệp đã lưu (NULL: chỉ giá trị băm)|
| made_user_id| NULL| YES| int(10) unsigned| | | ID người tạo (NULL: job)|
| created_at| NULL| YES| timestamp| MUL| | Ngày giờ tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| audit_reports_created_at_index| created_at| | |
| audit_reports_sha256_index| sha256| | |

## backup_runs
Bảng lưu các lần chạy sao lưu và khôi phục, tiến độ và kết quả.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| uuid| | NO| varchar(36)| UNI| | Chuỗi ngẫu nhiên duy nhất|
| kind| | NO| varchar(16)| MUL| | Loại (backup, restore)|
| triggered_by| | NO| varchar(16)| | | Chạy từ (screen, command, schedule)|
| status| | NO| varchar(16)| MUL| | Trạng thái (queued, running, succeeded, warning, failed, stalled)|
| stage| NULL| YES| varchar(32)| | | Giai đoạn hiện tại|
| progress| 0| NO| tinyint(3) unsigned| | | Tiến độ (%)|
| stage_done| 0| NO| bigint(20) unsigned| | | Khối lượng đã xong ở giai đoạn hiện tại|
| stage_total| 0| NO| bigint(20) unsigned| | | Tổng khối lượng của giai đoạn hiện tại|
| stages| NULL| YES| longtext| | | Thông tin từng giai đoạn (JSON)|
| targets| NULL| YES| longtext| | | Đối tượng (JSON)|
| file_name| NULL| YES| varchar(100)| | | Tên tệp sao lưu (không có .zip)|
| file_size| NULL| YES| bigint(20) unsigned| | | Kích thước tệp (byte)|
| sha256| NULL| YES| varchar(64)| | | SHA-256 của tệp sao lưu|
| warnings| 0| NO| int(10) unsigned| | | Số cảnh báo|
| errors| 0| NO| int(10) unsigned| | | Số lỗi|
| message| NULL| YES| text| | | Thông báo|
| log_path| NULL| YES| varchar(255)| | | Đường dẫn log chi tiết|
| heartbeat_at| NULL| YES| timestamp| | | Lần hoạt động gần nhất|
| started_at| NULL| YES| timestamp| | | Ngày giờ bắt đầu|
| finished_at| NULL| YES| timestamp| | | Ngày giờ kết thúc|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| backup_runs_kind_created_at_index| kind,created_at| | |
| backup_runs_status_index| status| | |
| backup_runs_uuid_unique| uuid| UNIQUE| |

## browser_logs
Bảng lưu log của trình duyệt (lỗi script, request thất bại, trang đã mở). Không lưu giá trị đã nhập hay nội dung.  
Khi đặt kết nối cơ sở dữ liệu cho log (EXMENT_LOG_DB_CONNECTION), bảng được tạo trong cơ sở dữ liệu đó.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| base_user_id| NULL| YES| int(10) unsigned| MUL| | ID người dùng|
| kind| | NO| varchar(16)| MUL| | Loại (error, request, page)|
| path| NULL| YES| varchar(255)| | | Đường dẫn|
| status| NULL| YES| smallint(5) unsigned| | | Mã trạng thái HTTP (0: không phản hồi)|
| duration_ms| NULL| YES| int(10) unsigned| | | Thời gian (mili giây)|
| message| NULL| YES| varchar(500)| | | Thông báo lỗi|
| source| NULL| YES| varchar(255)| | | Vị trí (script và dòng)|
| count| 1| NO| int(10) unsigned| | | Số lần lỗi giống nhau|
| tab| NULL| YES| varchar(16)| | | Dấu của tab trình duyệt|
| browser| NULL| YES| varchar(50)| | | Trình duyệt|
| os| NULL| YES| varchar(50)| | | Hệ điều hành|
| screen| NULL| YES| varchar(20)| | | Kích thước màn hình|
| lang| NULL| YES| varchar(20)| | | Ngôn ngữ|
| created_at| NULL| YES| timestamp| MUL| | Ngày giờ tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| browser_logs_base_user_id_created_at_index| base_user_id,created_at| | |
| browser_logs_created_at_index| created_at| | |
| browser_logs_kind_created_at_index| kind,created_at| | |

## cell_style_presets
Bảng quản lý các preset về giao diện của giá trị trong danh sách (kiểu ô).
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| preset_name| | NO| varchar(40)| | | Tên preset|
| column_types| NULL| YES| longtext| | | Các loại cột có thể dùng (JSON; trống: tất cả)|
| options| NULL| YES| longtext| | | Cài đặt kiểu|
| order| 0| NO| int(10) unsigned| | | Thứ tự|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| cell_style_presets_suuid_index| suuid| | |

## conditions
Bảng polymorphic lưu các loại điều kiện. Bảng này lưu điều kiện của cài đặt độ ưu tiên biểu mẫu, cài đặt cập nhật dữ liệu, hành động của quy trình làm việc, v.v.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| morph_type| | NO| varchar(255)| MUL| | Khóa polymorphic (loại)|
| morph_id| | NO| int(10) unsigned| | | Khóa polymorphic (ID)|
| condition_type| | NO| int(11)| | | Loại mục điều kiện (*)|
| condition_key| | NO| int(11)| | | Khóa loại điều kiện tìm kiếm|
| target_column_id| NULL| YES| int(11)| | | ID của mục điều kiện|
| condition_value| NULL| YES| varchar(1024)| | | Giá trị điều kiện|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

*) 0: Cột tùy chỉnh, 1: Cột hệ thống, 2: ID cha, 3: Quy trình làm việc, 4: Điều kiện khác

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| conditions_morph_type_morph_id_index| morph_type,morph_id| | |
| PRIMARY| id| UNIQUE| |

## custom_columns
Bảng quản lý cột tùy chỉnh.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| custom_table_id| | NO| int(10) unsigned| MUL| | ID của bảng tùy chỉnh|
| column_name| | NO| varchar(255)| MUL| | Tên cột (chữ và số)|
| column_view_name| | NO| varchar(255)| | | Tên hiển thị cột|
| column_type| | NO| varchar(255)| MUL| | Loại cột|
| description| NULL| YES| varchar(1000)| | | Mô tả|
| system_flg| 0| NO| tinyint(1)| | | Cờ quản lý hệ thống|
| order| 0| NO| int(11)| | | Thứ tự sắp xếp|
| options| NULL| YES| longtext| | | Các tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_columns_column_name_index| column_name| | |
| custom_columns_column_type_index| column_type| | |
| custom_columns_custom_table_id_foreign| custom_table_id| | |
| custom_columns_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Loại cột áp dụng |Ghi chú | 
|---|---|---|
| required| Chung| 1: Bắt buộc| 
| index_enabled| Chung| 1: Chỉ mục tìm kiếm| 
| freeword_search| Chỉ cột có chỉ mục tìm kiếm| 1: Đối tượng tìm kiếm tự do| 
| unique| Chung| 1: Duy nhất| 
| init_only| Chung| 1: Chỉ nhập một lần| 
| placeholder| Chung| Văn bản gợi ý| 
| help| Chung| Trợ giúp| 
| min_width| Chung| Độ rộng cột (tối thiểu)| 
| max_width| Chung| Độ rộng cột (tối đa)| 
| default| Chung (trừ tệp và hình ảnh)| Giá trị ban đầu| 
| string_length| Các mục văn bản| Số ký tự tối đa| 
| available_characters| Văn bản một dòng| Ký tự được phép| 
| suggest_input| Văn bản một dòng| 1: Gợi ý nhập liệu| 
| regex_validate| Văn bản một dòng| Biểu thức chính quy (chỉ hiển thị ở chế độ chuyên gia)| 
| rows| Văn bản nhiều dòng| Chiều cao (số dòng)| 
| number_min| Các mục số| Giá trị tối thiểu| 
| number_max| Các mục số| Giá trị tối đa| 
| number_format| Các mục số| Hiển thị số có dấu phân cách hàng nghìn| 
| calc_formula| Các mục số| Công thức tính| 
| updown_button| Số nguyên| 1: Hiển thị nút +-| 
| decimal_digit| Số thập phân, Tiền tệ| Số chữ số thập phân| 
| percent_format| Số thập phân| Hiển thị dạng phần trăm| 
| currency_symbol| Tiền tệ| Định dạng tiền tệ| 
| default_type| Các mục liên quan đến ngày, Người dùng| Loại giá trị ban đầu| 
| datetime_now_saving| Các mục liên quan đến ngày| 1: Ghi ngày giờ thực hiện khi lưu| 
| datetime_now_creating| Các mục liên quan đến ngày| 1: Ghi ngày giờ thực hiện khi tạo| 
| auto_number_type| Đánh số tự động| Loại đánh số tự động| 
| auto_number_format| Đánh số tự động| Định dạng đánh số tự động| 
| select_item| Lựa chọn| Lựa chọn| 
| select_item_valtext| Lựa chọn (giá trị và nhãn)| Lựa chọn| 
| check_radio_enabled| Lựa chọn, Lựa chọn (giá trị và nhãn)| 1: Hiển thị dạng nút radio / hộp kiểm| 
| free_input| Lựa chọn| 1: Cho phép nhập tự do| 
| select_target_table| Lựa chọn (từ bảng khác)| Bảng đối tượng| 
| select_target_view| Lựa chọn (từ bảng khác), Người dùng, Tổ chức| Chế độ xem điều kiện lọc| 
| select_import_column_id| Lựa chọn (từ bảng khác), Người dùng, Tổ chức| Cột khóa khi nhập| 
| select_export_column_id| Lựa chọn (từ bảng khác), Người dùng, Tổ chức| Cột khóa khi xuất| 
| select_load_ajax| Lựa chọn (từ bảng khác), Người dùng, Tổ chức| 1: Tìm kiếm lựa chọn mỗi lần nhập| 
| checkbox_enabled| YES/NO| 1: Hiển thị dạng hộp kiểm| 
| required_yes| YES/NO| 1: Bắt buộc YES| 
| true_value| Lựa chọn 2 giá trị| Giá trị của lựa chọn 1| 
| true_label| Lựa chọn 2 giá trị| Nhãn của lựa chọn 1| 
| false_value| Lựa chọn 2 giá trị| Giá trị của lựa chọn 2| 
| false_label| Lựa chọn 2 giá trị| Nhãn của lựa chọn 2| 
| multiple_enabled| Các mục tệp, các mục lựa chọn, Người dùng, Tổ chức| 1: Cho phép chọn nhiều| 
| accept_extensions| Các mục tệp| Phần mở rộng được phép tải lên| 
| showing_all_user_organizations| Người dùng, Tổ chức| Hiển thị cả người dùng / tổ chức không có quyền| 


## custom_column_multisettings
Bảng quản lý nhiều cài đặt liên quan đến bảng tùy chỉnh (cài đặt cột hiển thị tiêu đề, cài đặt khóa duy nhất kết hợp, so sánh 2 cột, cài đặt tự động chia sẻ dữ liệu, v.v.).
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| custom_table_id| | NO| int(10) unsigned| | | ID của bảng tùy chỉnh|
| multisetting_type| 1| NO| int(11)| | | Loại cài đặt (*)|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| priority| 0| NO| int(10) unsigned| | | Thứ tự sắp xếp / độ ưu tiên|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

*) 1: Cài đặt khóa duy nhất kết hợp, 2: Cài đặt cột hiển thị tiêu đề, 3: So sánh 2 cột, 4: Cài đặt tự động chia sẻ dữ liệu

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_column_multisettings_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Cài đặt áp dụng |Ghi chú | 
|---|---|---|
| unique1_id| Cài đặt khóa duy nhất kết hợp| Khóa duy nhất kết hợp 1| 
| unique2_id| Cài đặt khóa duy nhất kết hợp| Khóa duy nhất kết hợp 2| 
| unique3_id| Cài đặt khóa duy nhất kết hợp| Khóa duy nhất kết hợp 3| 
| table_label_id| Cài đặt cột hiển thị tiêu đề| ID của cột đối tượng| 
| compare_column1_id| So sánh 2 cột| Cột kiểm tra (A)| 
| compare_column2_id| So sánh 2 cột| Cột so sánh (B)| 
| compare_type| So sánh 2 cột| Điều kiện| 
| share_trigger_type| Cài đặt tự động chia sẻ dữ liệu| Thời điểm kích hoạt (1: khi tạo mới, 2: khi cập nhật)| 
| share_column_id| Cài đặt tự động chia sẻ dữ liệu| ID của cột đối tượng| 
| share_permission| Cài đặt tự động chia sẻ dữ liệu| Quyền áp dụng (1: chỉnh sửa, 2: xem)| 

## custom_copies
Bảng quản lý cài đặt sao chép dữ liệu.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| from_custom_table_id| | NO| int(10) unsigned| MUL| | ID của bảng nguồn sao chép|
| to_custom_table_id| | NO| int(10) unsigned| MUL| | ID của bảng đích sao chép|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_copies_from_custom_table_id_foreign| from_custom_table_id| | |
| custom_copies_suuid_index| suuid| | |
| custom_copies_to_custom_table_id_foreign| to_custom_table_id| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| label| Nhãn nút| 
| icon| Biểu tượng của nút| 
| button_class| Class HTML của nút| 
| child_copy| Cài đặt bảng con| 

## custom_copy_columns
Bảng con của cài đặt sao chép dữ liệu. Quản lý các cột tùy chỉnh áp dụng.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| custom_copy_id| | NO| int(10) unsigned| MUL| | ID của cài đặt sao chép dữ liệu|
| from_column_type| NULL| YES| int(11)| | | Loại cột tùy chỉnh nguồn sao chép|
| from_column_table_id| NULL| YES| int(10) unsigned| | | ID bảng của cột tùy chỉnh nguồn sao chép|
| from_column_target_id| NULL| YES| int(11)| | | ID của cột tùy chỉnh nguồn sao chép|
| to_column_type| 0| NO| int(11)| | | Loại cột tùy chỉnh đích sao chép|
| to_column_table_id| | NO| int(10) unsigned| | | ID bảng của cột tùy chỉnh đích sao chép|
| to_column_target_id| | NO| int(11)| | | ID của cột tùy chỉnh đích sao chép|
| copy_column_type| 0| NO| int(11)| | | 0: Cài đặt cột sao chép, 1: Cài đặt hộp thoại nhập|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_copy_columns_custom_copy_id_foreign| custom_copy_id| | |
| PRIMARY| id| UNIQUE| |

## custom_forms
Bảng quản lý biểu mẫu tùy chỉnh.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| custom_table_id| | NO| int(10) unsigned| MUL| | ID của bảng tùy chỉnh|
| form_view_name| | NO| varchar(256)| | | Tên hiển thị biểu mẫu|
| default_flg| 0| NO| tinyint(1)| | | 1: Biểu mẫu mặc định|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_forms_custom_table_id_foreign| custom_table_id| | |
| custom_forms_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| form_label_type| Cách hiển thị nhãn| 
| show_grid_type| Cách hiển thị màn hình chi tiết| 

## custom_form_blocks
Bảng con của biểu mẫu tùy chỉnh. Quản lý các khối biểu mẫu.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| custom_form_id| | NO| int(10) unsigned| MUL| | ID của biểu mẫu tùy chỉnh|
| form_block_view_name| NULL| YES| varchar(255)| | | Tên khối biểu mẫu|
| form_block_type| | NO| int(11)| | | Loại khối biểu mẫu (*)|
| form_block_target_table_id| NULL| YES| int(10) unsigned| MUL| | ID của bảng tùy chỉnh đối tượng|
| available| 0| NO| tinyint(1)| | | 1: Sử dụng|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

*) 0: Mặc định, 1: Bảng con (một-nhiều), 2: Bảng con (nhiều-nhiều)

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_form_blocks_custom_form_id_foreign| custom_form_id| | |
| custom_form_blocks_form_block_target_table_id_foreign| form_block_target_table_id| | |
| PRIMARY| id| UNIQUE| |

## custom_form_columns
Bảng con của khối biểu mẫu. Quản lý các mục biểu mẫu trong khối.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| NULL| YES| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| custom_form_block_id| | NO| int(10) unsigned| MUL| | ID của khối biểu mẫu|
| form_column_type| | NO| int(11)| | | Loại mục biểu mẫu (*)|
| form_column_target_id| NULL| YES| int(11)| | | ID của mục biểu mẫu|
| row_no| 1| NO| int(11)| | | Vị trí đặt (số hàng)|
| column_no| 1| NO| int(11)| | | Vị trí đặt (số cột)|
| width| NULL| YES| int(11)| | | Độ rộng cột|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| order| 0| NO| int(11)| | | Thứ tự hiển thị|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

*) 0: Cột tùy chỉnh, 1: Cột hệ thống, 99: Mục khác

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_form_columns_custom_form_block_id_foreign| custom_form_block_id| | |
| custom_form_columns_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Mục áp dụng | Ghi chú | 
|---|---|---|
| form_column_view_name| Cột tùy chỉnh| Tên hiển thị của trường| 
| field_label_type| Cột tùy chỉnh| Cách hiển thị nhãn| 
| field_showing_type| Cột tùy chỉnh| Loại trường| 
| required| Cột tùy chỉnh| 1: Mục bắt buộc| 
| default_type| Cột tùy chỉnh| Loại giá trị ban đầu| 
| default| Cột tùy chỉnh| Giá trị ban đầu| 
| help| Cột tùy chỉnh| Trợ giúp| 
| changedata_target_column_id| Cột tùy chỉnh| Cài đặt liên kết dữ liệu (ID của cột đối tượng)| 
| changedata_column_id| Cột tùy chỉnh| Cài đặt liên kết dữ liệu (ID của cột liên kết)| 
| relation_filter_target_column_id| Cột tùy chỉnh| Lọc theo quan hệ (ID của cột đối tượng)| 
| html| HTML, HTML mở rộng| HTML| 
| text| Tiêu đề, Mô tả| Văn bản| 
| append_hr| Tiêu đề| 1: Kẻ đường phân cách| 
| image_aslink| Hình ảnh| 1: Hiển thị hình ảnh dạng liên kết| 

## custom_form_priorities
Bảng quản lý độ ưu tiên hiển thị của biểu mẫu tùy chỉnh.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| custom_form_id| | NO| int(10) unsigned| | | ID của biểu mẫu tùy chỉnh|
| order| 0| NO| int(10) unsigned| | | Thứ tự xét độ ưu tiên|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| condition_join| Cách kết hợp điều kiện (and, or)| 

## custom_operations
Bảng quản lý cài đặt cập nhật dữ liệu.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| custom_table_id| | NO| int(10) unsigned| | | ID của bảng tùy chỉnh|
| operation_type| NULL| YES| varchar(255)| | | Thời điểm cập nhật|
| operation_name| | NO| varchar(40)| | | Tên thao tác|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_operations_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| button_label| Nhãn nút| 
| button_icon| Biểu tượng của nút| 
| button_class| Class HTML của nút| 
| condition_join| Cách kết hợp điều kiện (and, or)| 

## custom_operation_columns
Bảng con của cài đặt cập nhật dữ liệu. Quản lý cột đối tượng và nội dung cập nhật.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| custom_operation_id| | NO| int(10) unsigned| MUL| | ID của cài đặt cập nhật dữ liệu|
| view_column_type| 0| NO| int(11)| | | 0: Cột tùy chỉnh<br>1: Cột hệ thống|
| view_column_target_id| | NO| int(11)| | | ID của cột đối tượng|
| update_value_text| | NO| varchar(1024)| | | Giá trị cập nhật|
| operation_column_type| 0| NO| int(11)| | | 0: Cài đặt cột cập nhật, 1: Cài đặt hộp thoại nhập|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_operation_columns_custom_operation_id_foreign| custom_operation_id| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| operation_update_type| Loại cập nhật (default: giá trị cố định, system: giá trị hệ thống)| 

## custom_relations
Bảng quản lý cài đặt quan hệ giữa các bảng tùy chỉnh.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| parent_custom_table_id| | NO| int(10) unsigned| MUL| | ID của bảng cha|
| child_custom_table_id| | NO| int(10) unsigned| MUL| | ID của bảng con|
| relation_type| 0| NO| int(11)| | | 1: Một-nhiều<br>2: Nhiều-nhiều|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_relations_child_custom_table_id_foreign| child_custom_table_id| | |
| custom_relations_parent_custom_table_id_foreign| parent_custom_table_id| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| parent_import_column_id| ID của cột khóa khi nhập| 
| parent_export_column_id| ID của cột khóa khi xuất| 

## custom_relation_values
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| parent_id| | NO| int(10) unsigned| MUL| | |
| child_id| | NO| int(10) unsigned| MUL| | |

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_relation_values_child_id_index| child_id| | |
| custom_relation_values_parent_id_index| parent_id| | |
| PRIMARY| id| UNIQUE| |

## custom_tables
Bảng quản lý bảng tùy chỉnh.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| table_name| | NO| varchar(256)| | | Tên bảng (chữ và số)|
| table_view_name| | NO| varchar(256)| | | Tên hiển thị bảng|
| description| NULL| YES| varchar(1000)| | | Mô tả|
| system_flg| 0| NO| tinyint(1)| | | 1: Bảng hệ thống|
| showlist_flg| 1| NO| tinyint(1)| | | 1: Hiển thị trong danh sách|
| order| 0| NO| int(11)| | | Thứ tự hiển thị|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_tables_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| color| Màu| 
| icon| Biểu tượng| 
| search_enabled| 1: Cho phép tìm kiếm| 
| use_label_id_flg| Dùng ID làm nhãn| 
| one_record_flg| 1: Chỉ cho phép lưu một bản ghi| 
| attachment_flg| 1: Sử dụng tệp đính kèm| 
| comment_flg| 1: Sử dụng bình luận| 
| revision_flg| 1: Sử dụng lịch sử thay đổi dữ liệu| 
| revision_count| Số phiên bản lịch sử thay đổi| 
| all_user_editable_flg| 1: Tất cả người dùng có thể chỉnh sửa| 
| all_user_viewable_flg| 1: Tất cả người dùng có thể xem| 
| all_user_accessable_flg| 1: Tất cả người dùng có thể tham chiếu| 

## custom_value_authoritables
Bảng quản lý cài đặt quyền của từng dữ liệu.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| parent_type| NULL| YES| varchar(255)| MUL| | Tên chữ và số của bảng đối tượng|
| parent_id| NULL| YES| bigint(20) unsigned| | | ID của dữ liệu đối tượng|
| authoritable_type| | NO| varchar(255)| MUL| | Loại quyền|
| authoritable_user_org_type| | NO| varchar(255)| MUL| | Đối tượng được cấp quyền (người dùng hoặc tổ chức)|
| authoritable_target_id| NULL| YES| int(11)| MUL| | ID của đối tượng được cấp quyền|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_value_authoritables_authoritable_target_id_index| authoritable_target_id| | |
| custom_value_authoritables_authoritable_type_index| authoritable_type| | |
| custom_value_authoritables_authoritable_user_org_type_index| authoritable_user_org_type| | |
| custom_value_authoritables_parent_type_parent_id_index| parent_type,parent_id| | |
| PRIMARY| id| UNIQUE| |

## custom_views
Bảng quản lý chế độ xem tùy chỉnh.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| custom_table_id| | NO| int(10) unsigned| MUL| | ID của bảng tùy chỉnh|
| view_type| 0| NO| int(11)| | | 0: Chế độ xem hệ thống<br>1: Chế độ xem người dùng|
| view_kind_type| 0| NO| int(11)| | | Loại chế độ xem (*)|
| view_view_name| | NO| varchar(40)| | | Tên hiển thị của chế độ xem|
| default_flg| 0| NO| tinyint(1)| | | 1: Chế độ xem mặc định|
| order| 0| NO| int(11)| | | Thứ tự|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| custom_options| NULL| YES| longtext| | | Cài đặt tùy chọn dùng trong plugin|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

*) 0: Chế độ xem danh sách, 1: Chế độ xem tổng hợp, 2: Chế độ xem lịch, 3: Chế độ xem điều kiện, 4: Plugin, 9: Chế độ xem toàn bộ dữ liệu

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_views_custom_table_id_foreign| custom_table_id| | |
| custom_views_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| use_view_infobox| 1: Sử dụng hộp thông tin của chế độ xem| 
| view_infobox_title| Hộp thông tin - Tiêu đề| 
| view_infobox| Hộp thông tin - Nội dung| 
| pager_count| Số dòng hiển thị| 
| condition_join| Cách kết hợp điều kiện (and, or)| 

## custom_view_columns
Bảng con của chế độ xem tùy chỉnh. Bảng quản lý các cột hiển thị.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| custom_view_id| | NO| int(10) unsigned| MUL| | ID của chế độ xem tùy chỉnh|
| view_column_type| 0| NO| int(11)| | | 0: Cột tùy chỉnh<br>1: Cột hệ thống|
| view_column_table_id| | NO| int(10) unsigned| | | ID bảng của cột|
| view_column_target_id| NULL| YES| int(11)| | | ID của cột|
| order| 0| NO| int(10) unsigned| | | Thứ tự hiển thị|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|
| view_column_name| NULL| YES| varchar(40)| | | Tên hiển thị thay thế|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_view_columns_custom_view_id_foreign| custom_view_id| | |
| custom_view_columns_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Loại chế độ xem | Ghi chú | 
|---|---|---|
| view_pivot_column_id| Chung| ID của cột khóa tham chiếu| 
| view_pivot_table_id| Chung| ID bảng của cột khóa tham chiếu| 
| view_group_condition| Chế độ xem tổng hợp| Loại cột| 
| sort_order| Chế độ xem tổng hợp| Sắp xếp| 
| sort_type| Chế độ xem tổng hợp| Thứ tự sắp xếp (1: tăng dần, -1: giảm dần)| 
| color| Chế độ xem lịch| Màu hiển thị| 
| font_color| Chế độ xem lịch| Màu chữ| 
| end_date_target| Chế độ xem lịch| ID cột của ngày kết thúc| 
| end_date_type| Chế độ xem lịch| Loại cột của ngày kết thúc| 

## custom_view_filters
Bảng con của chế độ xem tùy chỉnh. Bảng quản lý điều kiện hiển thị dữ liệu.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| NULL| YES| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| custom_view_id| | NO| int(10) unsigned| MUL| | ID của chế độ xem tùy chỉnh|
| view_column_type| 0| NO| int(11)| | | 0: Cột tùy chỉnh<br>1: Cột hệ thống|
| view_column_table_id| | NO| int(10) unsigned| | | ID bảng của cột|
| view_column_target_id| NULL| YES| int(11)| | | ID của cột|
| view_filter_condition| | NO| int(11)| | | Loại điều kiện tìm kiếm|
| view_filter_condition_value_text| NULL| YES| varchar(1024)| | | Giá trị điều kiện|
| view_filter_condition_value_table_id| NULL| YES| int(10) unsigned| | | ID bảng của giá trị điều kiện|
| view_filter_condition_value_id| NULL| YES| int(10) unsigned| | | ID cột của giá trị điều kiện|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_view_filters_custom_view_id_foreign| custom_view_id| | |
| custom_view_filters_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| view_pivot_column_id| ID của cột khóa tham chiếu| 
| view_pivot_table_id| ID bảng của cột khóa tham chiếu| 

## custom_view_grid_filters
Bảng con của chế độ xem tùy chỉnh. Bảng quản lý việc chỉ định mục "Bộ lọc" của chế độ xem.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| custom_view_id| | NO| int(10) unsigned| MUL| | ID của chế độ xem tùy chỉnh|
| view_column_type| 0| NO| int(11)| | | 0: Cột tùy chỉnh<br>1: Cột hệ thống|
| view_column_table_id| | NO| int(10) unsigned| | | ID bảng của cột|
| view_column_target_id| NULL| YES| int(11)| | | ID của cột|
| order| 0| NO| int(10) unsigned| | | Thứ tự hiển thị|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_view_grid_filters_custom_view_id_foreign| custom_view_id| | |
| custom_view_grid_filters_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| view_pivot_column_id| ID của cột khóa tham chiếu| 
| view_pivot_table_id| ID bảng của cột khóa tham chiếu| 

## custom_view_sorts
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| NULL| YES| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| custom_view_id| | NO| int(10) unsigned| MUL| | ID của chế độ xem tùy chỉnh|
| view_column_type| 0| NO| int(11)| | | 0: Cột tùy chỉnh<br>1: Cột hệ thống|
| view_column_table_id| | NO| int(10) unsigned| | | ID bảng của cột|
| view_column_target_id| NULL| YES| int(11)| | | ID của cột|
| sort| 1| NO| int(11)| | | 1: Tăng dần<br>-1: Giảm dần|
| priority| 0| NO| int(10) unsigned| | | Thứ tự ưu tiên|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_view_sorts_custom_view_id_foreign| custom_view_id| | |
| custom_view_sorts_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| view_pivot_column_id| ID của cột khóa tham chiếu| 
| view_pivot_table_id| ID bảng của cột khóa tham chiếu| 

## custom_view_summaries
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| custom_view_id| | NO| int(10) unsigned| MUL| | ID của chế độ xem tùy chỉnh|
| view_column_type| 0| NO| int(11)| | | 0: Cột tùy chỉnh<br>1: Cột hệ thống|
| view_column_table_id| | NO| int(10) unsigned| | | ID bảng của cột|
| view_column_target_id| NULL| YES| int(11)| | | ID của cột|
| view_summary_condition| 0| NO| int(10) unsigned| | | Loại tổng hợp (*)|
| view_column_name| NULL| YES| varchar(40)| | | Tên hiển thị thay thế|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

*)1: Tổng, 3: Số lượng, 4: Giá trị tối thiểu, 5: Giá trị tối đa

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| custom_view_summaries_custom_view_id_foreign| custom_view_id| | |
| custom_view_summaries_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| view_pivot_column_id| ID của cột khóa tham chiếu| 
| view_pivot_table_id| ID bảng của cột khóa tham chiếu| 
| sort_order| Sắp xếp| 
| sort_type| Thứ tự sắp xếp (1: tăng dần, -1: giảm dần)| 

## dashboards
Bảng quản lý bảng điều khiển.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| dashboard_type| 0| NO| int(11)| | | 0: Bảng điều khiển hệ thống, 1: Bảng điều khiển người dùng|
| dashboard_name| | NO| varchar(256)| MUL| | Tên bảng điều khiển (chữ và số)|
| dashboard_view_name| | NO| varchar(40)| | | Tên hiển thị của bảng điều khiển|
| default_flg| 0| NO| tinyint(1)| | | 1: Bảng điều khiển mặc định|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| dashboards_dashboard_name_index| dashboard_name| | |
| dashboards_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| row1| Số cột của hàng 1 trong bảng điều khiển| 
| row2| Số cột của hàng 2 trong bảng điều khiển| 
| row3| Số cột của hàng 3 trong bảng điều khiển| 
| row4| Số cột của hàng 4 trong bảng điều khiển| 

## dashboard_boxes
Bảng con của bảng điều khiển. Quản lý các mục hiển thị trong bảng điều khiển.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| dashboard_id| | NO| int(10) unsigned| MUL| | ID của bảng điều khiển|
| row_no| | NO| int(11)| MUL| | Số hàng|
| column_no| | NO| int(11)| MUL| | Số cột|
| dashboard_box_view_name| | NO| varchar(40)| | | Tên hiển thị của mục|
| dashboard_box_type| | NO| varchar(255)| | | Loại mục|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| dashboard_boxes_column_no_index| column_no| | |
| dashboard_boxes_dashboard_id_foreign| dashboard_id| | |
| dashboard_boxes_row_no_index| row_no| | |
| dashboard_boxes_suuid_index| suuid| | |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Loại bảng điều khiển | Ghi chú | 
|---|---|---|
| target_table_id| Chung (trừ Hệ thống)| Bảng đối tượng| 
| target_view_id| Chung (trừ Hệ thống)| Chế độ xem đối tượng| 
| pager_count| Danh sách dữ liệu| Hiển thị (theo hệ thống hoặc số dòng hiển thị)| 
| target_system_id| Hệ thống| Mục hiển thị (*)| 
| content| Hệ thống| Nội dung trình soạn thảo| 
| html| Hệ thống| HTML| 
| chart_type| Biểu đồ| Loại biểu đồ| 
| chart_axisx| Biểu đồ| Mục trục X| 
| chart_axisy| Biểu đồ| Mục trục Y| 
| chart_axis_label| Biểu đồ| Hiển thị nhãn (1: trục X, 2: trục Y)| 
| chart_axis_name| Biểu đồ| Hiển thị tên mục (1: trục X, 2: trục Y)| 
| chart_options| Biểu đồ| Cài đặt tùy chọn (1: bắt đầu từ 0, 2: hiển thị chú giải)| 
| calendar_type| Lịch| Loại lịch (theo tháng, danh sách)| 

*) 1: Hướng dẫn, 2: Danh sách tin mới của Exment, 3: Trình soạn thảo, 4: HTML

## data_access_daily
Bảng lưu số lần đọc và ghi dữ liệu theo ngày, được báo cáo kiểm toán IT sử dụng.  
Khi đặt kết nối cơ sở dữ liệu cho log (EXMENT_LOG_DB_CONNECTION), bảng được tạo trong cơ sở dữ liệu đó.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| date| | NO| date| MUL| | Ngày|
| base_user_id| NULL| YES| int(10) unsigned| | | ID người dùng|
| custom_table_id| | NO| int(10) unsigned| | | ID của bảng tùy chỉnh|
| kind| | NO| varchar(16)| | | Loại|
| via| | NO| varchar(8)| | | Kênh|
| count| | NO| int(10) unsigned| | | Số lần|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| data_access_daily_date_base_user_id_index| date,base_user_id| | |
| data_access_daily_date_custom_table_id_index| date,custom_table_id| | |

## data_access_logs
Bảng lưu nhật ký đọc và ghi dữ liệu (xem, liệt kê, tạo, cập nhật, xóa, khôi phục...).  
Khi đặt kết nối cơ sở dữ liệu cho log (EXMENT_LOG_DB_CONNECTION), bảng được tạo trong cơ sở dữ liệu đó.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| base_user_id| NULL| YES| int(10) unsigned| MUL| | ID người dùng|
| custom_table_id| | NO| int(10) unsigned| MUL| | ID của bảng tùy chỉnh|
| record_id| NULL| YES| bigint(20) unsigned| | | ID dữ liệu (NULL: danh sách)|
| custom_view_id| NULL| YES| int(10) unsigned| | | ID của view danh sách|
| custom_column_id| NULL| YES| int(10) unsigned| | | ID của cột có giá trị mã hóa đã được hiển thị|
| kind| | NO| varchar(16)| | | Loại (read, list, export, create, update, delete, restore, force_delete)|
| via| | NO| varchar(8)| | | Kênh (page, api, mcp, system)|
| ip| NULL| YES| varchar(64)| | | Địa chỉ IP|
| created_at| NULL| YES| timestamp| MUL| | Ngày giờ tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| data_access_logs_base_user_id_created_at_index| base_user_id,created_at| | |
| data_access_logs_created_at_index| created_at| | |
| data_access_logs_custom_table_id_record_id_created_at_index| custom_table_id,record_id,created_at| | |

## data_archives
Bảng quản lý lưu trữ dữ liệu (các dòng cũ được ghi ra tệp).
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| uuid| | NO| varchar(36)| UNI| | Chuỗi ngẫu nhiên duy nhất|
| kind| 'system'| NO| varchar(16)| | | Loại (system)|
| source| | NO| varchar(64)| MUL| | Nguồn (log hoặc bảng)|
| custom_table_id| NULL| YES| int(10) unsigned| | | ID của bảng tùy chỉnh|
| date_column| NULL| YES| varchar(64)| | | Cột ngày dùng để chọn dòng|
| before| NULL| YES| datetime| | | Các dòng cũ hơn ngày giờ này|
| range_from| NULL| YES| datetime| | | Phạm vi dòng (từ)|
| range_to| NULL| YES| datetime| | | Phạm vi dòng (đến)|
| row_count| 0| NO| bigint(20) unsigned| | | Số dòng|
| deleted_count| 0| NO| bigint(20) unsigned| | | Số dòng đã xóa|
| restored_count| 0| NO| bigint(20) unsigned| | | Số dòng đã khôi phục|
| bytes| 0| NO| bigint(20) unsigned| | | Kích thước (byte)|
| disk| | NO| varchar(16)| | | Nơi lưu (local, backup)|
| path| NULL| YES| varchar(255)| | | Đường dẫn tệp|
| sha256| NULL| YES| varchar(64)| | | SHA-256 của tệp|
| ids_hash| NULL| YES| varchar(64)| | | SHA-256 của các ID đã lưu trữ|
| exment_version| NULL| YES| varchar(32)| | | Phiên bản Exment|
| status| | NO| varchar(16)| MUL| | Trạng thái (writing, verified, completed, restored, failed)|
| warning| 0| NO| tinyint(1)| | | 1: Có cảnh báo|
| message| NULL| YES| text| | | Thông báo|
| legal_hold| 0| NO| tinyint(1)| | | 1: Legal hold|
| deleted_at| NULL| YES| datetime| MUL| | Ngày giờ cho vào thùng rác|
| purge_at| NULL| YES| datetime| MUL| | Ngày giờ dự kiến xóa vĩnh viễn|
| purge_notified_at| NULL| YES| datetime| | | Ngày giờ đã thông báo trước khi xóa|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| data_archives_deleted_at_index| deleted_at| | |
| data_archives_purge_at_index| purge_at| | |
| data_archives_source_index| source| | |
| data_archives_status_index| status| | |
| data_archives_uuid_unique| uuid| UNIQUE| |

## data_archive_events
Bảng lưu nhật ký từng thao tác của lưu trữ dữ liệu.  
Khi đặt kết nối cơ sở dữ liệu cho log (EXMENT_LOG_DB_CONNECTION), bảng được tạo trong cơ sở dữ liệu đó.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| data_archive_id| NULL| YES| bigint(20) unsigned| MUL| | ID của lưu trữ dữ liệu|
| source| NULL| YES| varchar(64)| | | Nguồn|
| action| | NO| varchar(16)| | | Thao tác (preview, archive, verify, restore, ...)|
| rows| NULL| YES| bigint(20) unsigned| | | Số dòng|
| detail| NULL| YES| varchar(500)| | | Chi tiết|
| user_id| NULL| YES| int(10) unsigned| | | ID người dùng|
| created_at| NULL| YES| timestamp| MUL| | Ngày giờ tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| data_archive_events_created_at_index| created_at| | |
| data_archive_events_data_archive_id_index| data_archive_id| | |

## data_share_authoritables
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| parent_type| NULL| YES| varchar(255)| MUL| | |
| parent_id| NULL| YES| bigint(20) unsigned| | | |
| authoritable_type| | NO| varchar(255)| MUL| | |
| authoritable_user_org_type| | NO| varchar(255)| MUL| | |
| authoritable_target_id| NULL| YES| int(11)| MUL| | |
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| data_share_authoritables_authoritable_target_id_index| authoritable_target_id| | |
| data_share_authoritables_authoritable_type_index| authoritable_type| | |
| data_share_authoritables_authoritable_user_org_type_index| authoritable_user_org_type| | |
| data_share_authoritables_parent_type_parent_id_index| parent_type,parent_id| | |
| PRIMARY| id| UNIQUE| |

## deleted_archives
Bảng lưu bản lưu trữ của dữ liệu đã xóa vĩnh viễn, được ghi ngay trước khi xóa để có thể xem hoặc khôi phục sau.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| custom_table_id| NULL| YES| int(10) unsigned| MUL| | ID của bảng tùy chỉnh|
| custom_table_name| | NO| varchar(256)| | | Tên bảng (chữ và số)|
| value_id| | NO| bigint(20) unsigned| | | ID của dữ liệu|
| value| NULL| YES| longtext| | | Giá trị và các cột hệ thống của dữ liệu (JSON)|
| children| NULL| YES| longtext| | | Dữ liệu của bảng con (1:n) (JSON)|
| comments| NULL| YES| longtext| | | Bình luận (JSON)|
| revisions| NULL| YES| longtext| | | Lịch sử thay đổi (JSON)|
| files| NULL| YES| longtext| | | Các tệp và nơi lưu bản sao (JSON)|
| deleted_at| NULL| YES| timestamp| | | Ngày giờ cho vào thùng rác|
| archived_at| NULL| YES| timestamp| MUL| | Ngày giờ lưu trữ|
| archived_by| NULL| YES| int(10) unsigned| | | ID người lưu trữ (NULL: theo lịch)|
| purge_after| NULL| YES| date| MUL| | Ngày có thể xóa bản lưu trữ (NULL: giữ lại)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| deleted_archives_archived_at_index| archived_at| | |
| deleted_archives_custom_table_id_value_id_index| custom_table_id,value_id| | |
| deleted_archives_purge_after_index| purge_after| | |

## document_issuers
Bảng quản lý thông tin bên phát hành in trên chứng từ (biểu mẫu không cần template).
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| code| | NO| varchar(32)| UNI| | Mã (tên dùng trong layout)|
| name| | NO| varchar(200)| | | Tên|
| postal_code| NULL| YES| varchar(16)| | | Mã bưu chính|
| address| NULL| YES| varchar(500)| | | Địa chỉ|
| tel| NULL| YES| varchar(32)| | | Số điện thoại|
| fax| NULL| YES| varchar(32)| | | Số fax|
| email| NULL| YES| varchar(255)| | | Địa chỉ email|
| registration_number| NULL| YES| varchar(14)| | | Số đăng ký bên phát hành hóa đơn hợp lệ|
| bank_account| NULL| YES| text| | | Tài khoản ngân hàng|
| logo_file_uuid| NULL| YES| varchar(36)| | | Tệp logo (files.uuid)|
| seal_file_uuid| NULL| YES| varchar(36)| | | Tệp con dấu (files.uuid)|
| is_default| 0| NO| tinyint(1)| | | 1: Bên phát hành mặc định|
| order| 0| NO| int(11)| | | Thứ tự|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| document_issuers_code_unique| code| UNIQUE| |

## document_issues
Bảng lưu thông tin các chứng từ (PDF) đã phát hành từ layout, kèm SHA-256 để kiểm tra bản sao sau này.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| document_layout_id| | NO| bigint(20) unsigned| MUL| | ID của layout|
| custom_table_id| | NO| int(10) unsigned| MUL| | ID của bảng tùy chỉnh|
| custom_value_id| | NO| bigint(20) unsigned| | | ID của dữ liệu|
| file_uuid| | NO| varchar(36)| MUL| | Tệp đính kèm (files.uuid)|
| file_name| | NO| varchar(255)| | | Tên tệp|
| sha256| | NO| char(64)| MUL| | SHA-256 của PDF|
| size| | NO| int(10) unsigned| | | Kích thước (byte)|
| pages| | NO| int(10) unsigned| | | Số trang|
| issued_user_id| NULL| YES| int(10) unsigned| | | ID người phát hành|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| document_issues_custom_table_id_custom_value_id_index| custom_table_id,custom_value_id| | |
| document_issues_document_layout_id_index| document_layout_id| | |
| document_issues_file_uuid_index| file_uuid| | |
| document_issues_sha256_index| sha256| | |

## document_layouts
Bảng quản lý layout của chứng từ (biểu mẫu không cần template).
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| uuid| | NO| varchar(36)| UNI| | Chuỗi ngẫu nhiên duy nhất|
| name| | NO| varchar(100)| | | Tên|
| custom_table_id| | NO| int(10) unsigned| MUL| | ID của bảng tùy chỉnh|
| definition| | NO| longtext| | | Định nghĩa layout (JSON)|
| status| 'draft'| NO| varchar(16)| MUL| | Trạng thái (draft: bản nháp, active: đang dùng)|
| button_label| NULL| YES| varchar(100)| | | Nhãn nút|
| source| 'screen'| NO| varchar(16)| | | Nơi lưu gần nhất (screen, import, mcp)|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn|
| activated_user_id| NULL| YES| int(10) unsigned| | | ID người kích hoạt|
| activated_at| NULL| YES| datetime| | | Ngày giờ kích hoạt|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| document_layouts_custom_table_id_index| custom_table_id| | |
| document_layouts_status_index| status| | |
| document_layouts_uuid_unique| uuid| UNIQUE| |

## document_number_sequences
Bảng quản lý số chứng từ (số cuối cùng đã cấp cho mỗi loại chứng từ và kỳ).
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| sequence_key| | NO| varchar(64)| MUL| | Loại chứng từ (quote, invoice, ...)|
| period| ''| NO| varchar(8)| | | Kỳ đặt lại số về 1 (ví dụ 202612, 2026; trống: không đặt lại)|
| last_number| 0| NO| int(10) unsigned| | | Số cuối cùng|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| document_number_sequences_sequence_key_period_unique| sequence_key,period| UNIQUE| |

## document_versions
Bảng lưu các phiên bản cũ của tệp đính kèm (tài liệu) khi bị thay thế.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| document_id| | NO| bigint(20) unsigned| MUL| | ID dữ liệu của tài liệu|
| version_no| | NO| int(10) unsigned| | | Số phiên bản|
| file_uuid| | NO| varchar(64)| | | Tệp của phiên bản đó (files.uuid)|
| document_name| NULL| YES| varchar(1024)| | | Tên tài liệu|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| bigint(20) unsigned| | | ID người tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| document_versions_document_id_version_no_unique| document_id,version_no| UNIQUE| |

## email_code_verifies
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| login_user_id| NULL| YES| int(10) unsigned| | | |
| verify_type| | NO| varchar(255)| | | |
| email| | NO| varchar(255)| | | |
| verify_code| | NO| varchar(255)| | | |
| valid_period_datetime| | NO| datetime| | | |
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## failed_jobs
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| |
| connection| | NO| text| | | |
| queue| | NO| text| | | |
| payload| | NO| longtext| | | |
| exception| | NO| longtext| | | |
| failed_at| current_timestamp()| NO| timestamp| | | |

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## files
Bảng quản lý các tệp đã tải lên.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| uuid| | NO| char(36)| PRI| | Chuỗi ngẫu nhiên duy nhất|
| file_type| NULL| YES| int(11)| MUL| | Loại tệp|
| local_dirname| | NO| varchar(255)| MUL| | Tên thư mục của tệp được lưu|
| local_filename| | NO| varchar(255)| MUL| | Tên của tệp được lưu|
| filename| | NO| varchar(255)| MUL| | Tên tệp gốc|
| parent_type| NULL| YES| varchar(255)| MUL| | Tên bảng của dữ liệu cha (chữ và số)|
| parent_id| NULL| YES| bigint(20) unsigned| | | ID dữ liệu cha|
| custom_column_id| NULL| YES| int(11)| | | ID của cột tùy chỉnh|
| custom_form_column_id| NULL| YES| int(11)| MUL| | ID của cột biểu mẫu tùy chỉnh|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| files_custom_form_column_id_index| custom_form_column_id| | |
| files_filename_index| filename| | |
| files_file_type_index| file_type| | |
| files_local_dirname_index| local_dirname| | |
| files_local_filename_index| local_filename| | |
| files_parent_type_parent_id_index| parent_type,parent_id| | |
| PRIMARY| uuid| UNIQUE| |

## file_audit_logs
Bảng lưu nhật ký thao tác trên máy chủ tệp (xem, tải xuống, chia sẻ, xóa...).
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| workspace_id| NULL| YES| int(10) unsigned| MUL| | ID của workspace|
| node_id| NULL| YES| int(10) unsigned| MUL| | ID của thư mục hoặc tệp (file_nodes)|
| node_name| NULL| YES| varchar(255)| | | Tên thư mục hoặc tệp tại thời điểm đó|
| user_id| NULL| YES| int(10) unsigned| MUL| | ID người dùng (NULL: hệ thống hoặc qua liên kết)|
| link_id| NULL| YES| int(10) unsigned| | | ID của liên kết chia sẻ|
| action| | NO| varchar(30)| MUL| | Thao tác|
| detail| NULL| YES| text| | | Chi tiết|
| ip| NULL| YES| varchar(45)| | | Địa chỉ IP|
| user_agent| NULL| YES| varchar(255)| | | User agent|
| created_at| | NO| datetime| MUL| | Ngày giờ tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_audit_logs_action_index| action| | |
| file_audit_logs_created_at_index| created_at| | |
| file_audit_logs_node_id_index| node_id| | |
| file_audit_logs_user_id_index| user_id| | |
| file_audit_logs_workspace_id_index| workspace_id| | |

## file_comments
Bảng quản lý bình luận về tệp trên máy chủ tệp.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| workspace_id| | NO| int(10) unsigned| MUL| | ID của workspace|
| node_id| | NO| int(10) unsigned| MUL| | ID của thư mục hoặc tệp (file_nodes)|
| body| | NO| text| | | Nội dung|
| mentions| NULL| YES| text| | | ID người dùng được nhắc bằng @ (JSON)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_comments_node_id_index| node_id| | |
| file_comments_workspace_id_index| workspace_id| | |

## file_data_links
Bảng quản lý liên kết giữa tệp hoặc thư mục của máy chủ tệp và dữ liệu của Exment.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| workspace_id| | NO| int(10) unsigned| MUL| | ID của workspace|
| node_id| | NO| int(10) unsigned| MUL| | ID của thư mục hoặc tệp (file_nodes)|
| table_name| | NO| varchar(256)| MUL| | Tên bảng (chữ và số)|
| data_id| | NO| int(10) unsigned| | | ID của dữ liệu|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_data_links_node_id_index| node_id| | |
| file_data_links_node_id_table_name_data_id_unique| node_id,table_name,data_id| UNIQUE| |
| file_data_links_table_name_data_id_index| table_name,data_id| | |
| file_data_links_workspace_id_index| workspace_id| | |

## file_favorites
Bảng quản lý mục yêu thích của máy chủ tệp.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| user_id| | NO| int(10) unsigned| MUL| | ID người dùng|
| node_id| | NO| int(10) unsigned| MUL| | ID của thư mục hoặc tệp (file_nodes)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_favorites_node_id_index| node_id| | |
| file_favorites_user_id_node_id_unique| user_id,node_id| UNIQUE| |

## file_follows
Bảng quản lý việc theo dõi trên máy chủ tệp (người dùng được thông báo khi có thay đổi).
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| workspace_id| | NO| int(10) unsigned| MUL| | ID của workspace|
| node_id| NULL| YES| int(10) unsigned| MUL| | ID thư mục hoặc tệp (NULL: workspace)|
| user_id| | NO| int(10) unsigned| MUL| | ID người dùng|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_follows_node_id_index| node_id| | |
| file_follows_user_id_index| user_id| | |
| file_follows_workspace_id_index| workspace_id| | |
| file_follows_workspace_id_node_id_user_id_unique| workspace_id,node_id,user_id| UNIQUE| |

## file_metadata_fields
Bảng quản lý các cột (metadata) của workspace trên máy chủ tệp.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| workspace_id| | NO| int(10) unsigned| MUL| | ID của workspace|
| name| | NO| varchar(64)| | | Tên cột (chữ và số)|
| label| | NO| varchar(256)| | | Tên hiển thị|
| field_type| | NO| varchar(20)| | | Loại (text, textarea, number, date, select, multiselect, boolean)|
| options| NULL| YES| text| | | Các lựa chọn (mỗi dòng một)|
| required| 0| NO| tinyint(1)| | | 1: Bắt buộc|
| default_value| NULL| YES| varchar(1000)| | | Giá trị mặc định|
| show_in_list| 1| NO| tinyint(1)| | | 1: Hiển thị trong danh sách|
| order| 0| NO| int(10) unsigned| | | Thứ tự|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_metadata_fields_workspace_id_index| workspace_id| | |
| file_metadata_fields_workspace_id_name_unique| workspace_id,name| UNIQUE| |

## file_nodes
Bảng quản lý các thư mục và tệp của máy chủ tệp.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| workspace_id| | NO| int(10) unsigned| MUL| | ID của workspace|
| parent_id| NULL| YES| int(10) unsigned| MUL| | ID của thư mục cha (NULL: cấp cao nhất của workspace)|
| node_type| | NO| varchar(10)| | | Loại (folder, file)|
| name| | NO| varchar(255)| | | Tên|
| has_unique_permissions| 0| NO| tinyint(1)| | | 1: Có quyền riêng (0: dùng quyền của cha)|
| current_version_id| NULL| YES| int(10) unsigned| | | ID của phiên bản hiện tại (chỉ tệp)|
| size| 0| NO| bigint(20) unsigned| | | Kích thước (byte)|
| mime_type| NULL| YES| varchar(255)| | | Kiểu MIME|
| checked_out_user_id| NULL| YES| int(10) unsigned| | | ID người dùng đã check out|
| checked_out_at| NULL| YES| datetime| | | Ngày giờ check out|
| trashed_at| NULL| YES| datetime| MUL| | Ngày giờ cho vào thùng rác|
| trashed_user_id| NULL| YES| int(10) unsigned| | | ID người dùng đã cho vào thùng rác|
| trash_root_id| NULL| YES| int(10) unsigned| MUL| | ID của thư mục được cho vào thùng rác cùng|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|
| metadata| NULL| YES| text| | | Giá trị của các cột (metadata) (JSON)|
| legal_hold| 0| NO| tinyint(1)| | | 1: Legal hold|
| requires_approval| 0| NO| tinyint(1)| | | 1: Tệp đưa vào cần phê duyệt (thư mục)|
| approval_status| NULL| YES| varchar(10)| MUL| | Trạng thái phê duyệt (draft, approved, rejected)|
| approval_user_id| NULL| YES| int(10) unsigned| | | ID người phê duyệt|
| approval_at| NULL| YES| datetime| | | Ngày giờ phê duyệt|
| approval_comment| NULL| YES| varchar(1000)| | | Bình luận phê duyệt|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_nodes_approval_status_index| approval_status| | |
| file_nodes_parent_id_index| parent_id| | |
| file_nodes_suuid_index| suuid| | |
| file_nodes_trash_root_id_index| trash_root_id| | |
| file_nodes_trashed_at_index| trashed_at| | |
| file_nodes_workspace_id_index| workspace_id| | |
| file_nodes_workspace_id_parent_id_trashed_at_index| workspace_id,parent_id,trashed_at| | |

## file_node_texts
Bảng quản lý văn bản trích từ tệp, dùng cho tìm kiếm của máy chủ tệp.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| node_id| | NO| int(10) unsigned| UNI| | ID của thư mục hoặc tệp (file_nodes)|
| version_id| NULL| YES| int(10) unsigned| | | ID của phiên bản|
| content| NULL| YES| longtext| | | Văn bản đã trích|
| status| | NO| varchar(10)| | | Trạng thái (done, none, failed)|
| method| NULL| YES| varchar(20)| | | Cách trích (text, office, pdf, ocr)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_node_texts_node_id_unique| node_id| UNIQUE| |

## file_node_versions
Bảng quản lý các phiên bản của tệp trên máy chủ tệp.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| node_id| | NO| int(10) unsigned| MUL| | ID của thư mục hoặc tệp (file_nodes)|
| version_no| | NO| int(10) unsigned| | | Số phiên bản|
| path| | NO| varchar(512)| | | Đường dẫn lưu trữ|
| size| 0| NO| bigint(20) unsigned| | | Kích thước (byte)|
| mime_type| NULL| YES| varchar(255)| | | Kiểu MIME|
| hash| NULL| YES| varchar(64)| | | Giá trị băm|
| comment| NULL| YES| varchar(1000)| | | Bình luận|
| thumbnail_path| NULL| YES| varchar(512)| | | Đường dẫn ảnh thu nhỏ|
| preview_path| NULL| YES| varchar(512)| | | Đường dẫn bản xem trước (PDF)|
| rendition_status| NULL| YES| varchar(10)| | | Trạng thái bản xem trước (NULL: chưa tạo, done, none, failed)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_node_versions_node_id_index| node_id| | |
| file_node_versions_node_id_version_no_unique| node_id,version_no| UNIQUE| |

## file_path_histories
Bảng lưu đường dẫn cũ của thư mục và tệp trên máy chủ tệp, để liên kết cũ vẫn mở được sau khi đổi tên hoặc di chuyển.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| workspace_id| | NO| int(10) unsigned| MUL| | ID của workspace|
| node_id| NULL| YES| int(10) unsigned| MUL| | ID thư mục hoặc tệp (NULL: tên cũ của workspace)|
| path_key| | NO| char(64)| MUL| | SHA-256 của đường dẫn|
| path| | NO| text| | | Đường dẫn|
| created_at| NULL| YES| datetime| | | Ngày giờ tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_path_histories_node_id_index| node_id| | |
| file_path_histories_path_key_index| path_key| | |
| file_path_histories_workspace_id_index| workspace_id| | |

## file_permissions
Bảng quản lý quyền của workspace và thư mục trên máy chủ tệp.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| workspace_id| | NO| int(10) unsigned| MUL| | ID của workspace|
| node_id| NULL| YES| int(10) unsigned| MUL| | ID thư mục hoặc tệp (NULL: thành viên của workspace)|
| target_type| | NO| varchar(20)| MUL| | Loại đối tượng (user, organization)|
| target_id| | NO| int(10) unsigned| | | ID người dùng hoặc tổ chức|
| level| | NO| tinyint(3) unsigned| | | Quyền (1: xem, 2: tải lên, 3: sửa, 4: quản lý)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_permissions_node_id_index| node_id| | |
| file_permissions_target_type_target_id_index| target_type,target_id| | |
| file_permissions_workspace_id_index| workspace_id| | |

## file_share_links
Bảng quản lý các liên kết chia sẻ của máy chủ tệp (chia sẻ ra bên ngoài và nhận tệp).
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| token| | NO| varchar(64)| UNI| | SHA-256 của token|
| token_encrypted| NULL| YES| text| | | Token đã mã hóa (để hiển thị lại URL)|
| workspace_id| | NO| int(10) unsigned| MUL| | ID của workspace|
| node_id| | NO| int(10) unsigned| MUL| | ID của thư mục hoặc tệp (file_nodes)|
| kind| | NO| varchar(10)| | | Loại (share: chia sẻ, request: nhận tệp)|
| password_hash| NULL| YES| varchar(255)| | | Giá trị băm của mật khẩu|
| expires_at| NULL| YES| datetime| | | Ngày giờ hết hạn|
| allow_download| 1| NO| tinyint(1)| | | 1: Cho phép tải xuống|
| max_access| NULL| YES| int(10) unsigned| | | Số lần mở tối đa (NULL: không giới hạn)|
| access_count| 0| NO| int(10) unsigned| | | Số lần đã mở|
| message| NULL| YES| varchar(1000)| | | Lời nhắn|
| revoked_at| NULL| YES| datetime| | | Ngày giờ vô hiệu hóa|
| revoked_user_id| NULL| YES| int(10) unsigned| | | ID người dùng đã vô hiệu hóa|
| last_accessed_at| NULL| YES| datetime| | | Ngày giờ mở gần nhất|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|
| received_count| 0| NO| int(10) unsigned| | | Số tệp đã nhận|
| received_bytes| 0| NO| bigint(20) unsigned| | | Kích thước đã nhận (byte)|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_share_links_node_id_index| node_id| | |
| file_share_links_token_unique| token| UNIQUE| |
| file_share_links_workspace_id_index| workspace_id| | |

## file_upload_sessions
Bảng quản lý trạng thái các lần tải lên chia phần của máy chủ tệp.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| varchar(40)| PRI| | ID của lần tải lên|
| workspace_id| | NO| int(10) unsigned| | | ID của workspace|
| parent_id| NULL| YES| int(10) unsigned| | | ID thư mục đích|
| user_id| | NO| int(10) unsigned| | | ID người dùng|
| name| | NO| varchar(255)| | | Tên tệp|
| relative_path| NULL| YES| varchar(1024)| | | Đường dẫn tương đối khi tải lên cả thư mục|
| total_size| | NO| bigint(20) unsigned| | | Tổng kích thước (byte)|
| received_size| 0| NO| bigint(20) unsigned| | | Kích thước đã nhận (byte)|
| comment| NULL| YES| varchar(1000)| | | Bình luận|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## file_workspaces
Bảng quản lý các workspace của máy chủ tệp.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| name| | NO| varchar(256)| | | Tên workspace|
| description| NULL| YES| text| | | Mô tả|
| quota_bytes| NULL| YES| bigint(20) unsigned| | | Giới hạn dung lượng (byte; NULL: không giới hạn)|
| trash_days| 30| NO| int(10) unsigned| | | Số ngày giữ trong thùng rác (0: đến khi xóa thủ công)|
| version_limit| 50| NO| int(10) unsigned| | | Số phiên bản giữ cho mỗi tệp|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| deleted_at| NULL| YES| timestamp| | | Ngày giờ xóa|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|
| deleted_user_id| NULL| YES| int(10) unsigned| | | ID người xóa|
| retention_days| NULL| YES| int(10) unsigned| | | Số ngày không thể xóa tệp sau khi tạo (NULL: không có quy định)|
| retention_action| 'keep'| NO| varchar(10)| | | Sau thời gian lưu giữ (keep: giữ, delete: vào thùng rác)|
| legal_hold| 0| NO| tinyint(1)| | | 1: Legal hold (không thể xóa gì)|
| watermark| 0| NO| tinyint(1)| | | 1: Đóng dấu chìm lên bản xem trước|
| download_level| 1| NO| tinyint(3) unsigned| | | Quyền cần để tải xuống (1: xem, 3: sửa)|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| file_workspaces_suuid_index| suuid| | |

## insight_daily
Bảng lưu các số liệu theo ngày cho trang "Insights", được tạo mỗi đêm từ log.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| date| | NO| date| MUL| | Ngày|
| metric| | NO| varchar(40)| MUL| | Chỉ số|
| key| ''| NO| varchar(191)| | | Khóa (bảng, kết quả, công cụ...; trống: không có khóa)|
| value| 0| NO| bigint(20)| | | Giá trị|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| insight_daily_date_metric_key_unique| date,metric,key| UNIQUE| |
| insight_daily_metric_date_index| metric,date| | |

## jan_codes
Bảng quản lý mã JAN (mã vạch) gắn với dữ liệu.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| table_id| | NO| int(10) unsigned| MUL| | ID của bảng tùy chỉnh|
| target_id| | NO| int(10) unsigned| | | ID của dữ liệu đích|
| jan_code| | NO| varchar(40)| | | Mã JAN|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| jan_codes_table_id_foreign| table_id| | |

## line_account_links
Bảng quản lý liên kết giữa người dùng và tài khoản LINE.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| user_id| | NO| bigint(20) unsigned| UNI| | ID người dùng|
| line_user_id| NULL| YES| varchar(255)| UNI| | ID người dùng LINE|
| line_link_code| NULL| YES| varchar(255)| | | Mã dùng để liên kết|
| line_link_code_expires_at| NULL| YES| timestamp| | | Hạn của mã liên kết|
| linked_at| NULL| YES| timestamp| | | Ngày giờ liên kết|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| line_account_links_line_user_id_unique| line_user_id| UNIQUE| |
| line_account_links_user_id_unique| user_id| UNIQUE| |

## login_logs
Bảng lưu nhật ký đăng nhập (ai, khi nào, từ đâu, cách nào và kết quả).  
Khi đặt kết nối cơ sở dữ liệu cho log (EXMENT_LOG_DB_CONNECTION), bảng được tạo trong cơ sở dữ liệu đó.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| login_user_id| NULL| YES| int(10) unsigned| | | ID người dùng đăng nhập|
| base_user_id| NULL| YES| int(10) unsigned| MUL| | ID người dùng|
| login_name| NULL| YES| varchar(256)| | | Tên đăng nhập đã nhập|
| provider| NULL| YES| varchar(32)| | | Loại đăng nhập (pure, oauth, saml, ldap)|
| provider_name| NULL| YES| varchar(64)| | | Tên cài đặt đăng nhập|
| result| | NO| varchar(16)| MUL| | Kết quả (success, failure, lockout, logout)|
| failure_reason| NULL| YES| varchar(32)| | | Lý do thất bại|
| ip| NULL| YES| varchar(64)| | | Địa chỉ IP|
| user_agent| NULL| YES| varchar(512)| | | User agent|
| created_at| NULL| YES| timestamp| MUL| | Ngày giờ tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| login_logs_base_user_id_created_at_index| base_user_id,created_at| | |
| login_logs_created_at_index| created_at| | |
| login_logs_result_created_at_index| result,created_at| | |

## login_settings
Bảng quản lý các cài đặt đăng nhập mở rộng như xác thực SSO, xác thực 2 bước.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| login_view_name| | NO| varchar(255)| | | Tên hiển thị của cài đặt đăng nhập|
| login_type| | NO| varchar(255)| | | Loại đăng nhập|
| active_flg| 0| NO| tinyint(1)| | | 1: Bật|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Loại đăng nhập | Ghi chú | 
|---|---|---|
| oauth_provider_type| OAuth| Loại nhà cung cấp| 
| oauth_provider_name| OAuth| Tên nhà cung cấp (chữ và số)| 
| oauth_client_id| OAuth| Client ID| 
| oauth_client_secret| OAuth| Client Secret| 
| oauth_scope| OAuth| Phạm vi (scope)| 
| oauth_redirect_url| OAuth| URL chuyển hướng| 
| saml_name| SAML| Tên SAML (chữ và số)| 
| saml_idp_entityid| SAML| IdP Entity ID| 
| saml_idp_sso_url| SAML| URL đăng nhập của IdP| 
| saml_idp_ssout_url| SAML| URL đăng xuất của IdP| 
| saml_idp_x509| SAML| IdP X 509 Certificate| 
| saml_sp_name_id_format| SAML| SP Name ID Format| 
| saml_sp_entityid| SAML| SP Entity ID| 
| saml_sp_x509| SAML| SP X 509 Certificate| 
| saml_sp_privatekey| SAML| SP Private Key| 
| saml_option_name_id_encrypted| SAML| 1: Mã hóa NameID do SP gửi| 
| saml_option_authn_request_signed| SAML| 1: Ký yêu cầu xác thực do SP gửi| 
| saml_option_logout_request_signed| SAML| 1: Ký yêu cầu đăng xuất do SP gửi| 
| saml_option_logout_response_signed| SAML| 1: Ký phản hồi đăng xuất do SP gửi| 
| saml_option_proxy_vars| SAML| 1: Đang dùng reverse proxy, v.v.| 
| ldap_name| LDAP| Tên LDAP (chữ và số)| 
| ldap_hosts| LDAP| Tên máy chủ| 
| ldap_port| LDAP| Số cổng| 
| ldap_base_dn| LDAP| Base DN (tên phân biệt cơ sở)| 
| ldap_search_key| LDAP| Thuộc tính tìm kiếm người dùng| 
| ldap_account_prefix| LDAP| Tiền tố mã đăng nhập| 
| ldap_account_suffix| LDAP| Hậu tố mã đăng nhập| 
| ldap_use_ssl| LDAP| 1: Sử dụng SSL| 
| ldap_use_tls| LDAP| 1: Sử dụng TLS| 
| mapping_column_XX| Chung| Cài đặt ánh xạ (phần XX là tên trường của bảng người dùng)| 
| mapping_user_column| Chung| Cột tìm kiếm tài khoản| 
| sso_jit| Chung| 1: Tạo người dùng mới| 
| jit_rolegroups| Chung| Nhóm vai trò được gán khi tạo người dùng| 
| update_user_info| Chung| 1: Cập nhật thông tin người dùng| 
| login_button_label| Chung| Tên hiển thị của nút| 
| login_button_icon| SAML, OAuth| Biểu tượng nút| 
| login_button_background_color| Chung| Màu nền của nút| 
| login_button_background_color_hover| Chung| Màu nền của nút (khi di chuột)| 
| login_button_font_color| Chung| Màu chữ của nút| 
| login_button_font_color_hover| Chung| Màu chữ của nút (khi di chuột)| 

## login_users
Bảng quản lý thông tin đăng nhập của người dùng.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| base_user_id| | NO| int(10) unsigned| MUL| | ID người dùng|
| login_type| 'pure'| NO| varchar(255)| MUL| | Loại đăng nhập (thông thường, OAuth, SAML, v.v.)|
| login_provider| NULL| YES| varchar(32)| | | Loại nhà cung cấp đăng nhập|
| password_reset_flg| 0| NO| tinyint(1)| | | 1: Đặt lại mật khẩu|
| password| | NO| varchar(1000)| | | Mật khẩu|
| remember_token| NULL| YES| varchar(100)| | | |
| avatar| NULL| YES| varchar(512)| | | URI của ảnh đại diện|
| auth2fa_key| NULL| YES| text| | | |
| auth2fa_available| 0| NO| tinyint(1)| | | |
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| login_users_base_user_id_index| base_user_id| | |
| login_users_login_type_index| login_type| | |
| PRIMARY| id| UNIQUE| |

## mail_failed_contents
Bảng lưu các email không gửi được để có thể gửi lại.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| mail_send_log_id| | NO| bigint(20) unsigned| MUL| | ID của log gửi email|
| content| NULL| YES| longtext| | | Nội dung email (đã mã hóa; NULL: không lưu)|
| reason| NULL| YES| varchar(32)| | | Lý do không lưu (no_body, password, expired, resent)|
| tries| 1| NO| int(10) unsigned| | | Số lần gửi|
| resent_at| NULL| YES| datetime| | | Ngày giờ gửi lại|
| resent_by| NULL| YES| varchar(32)| | | ID người gửi lại|
| created_at| NULL| YES| timestamp| MUL| | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| mail_failed_contents_created_at_index| created_at| | |
| mail_failed_contents_mail_send_log_id_index| mail_send_log_id| | |

## mcp_logs
Bảng lưu nhật ký các lần gọi MCP.  
Khi đặt kết nối cơ sở dữ liệu cho log (EXMENT_LOG_DB_CONNECTION), bảng được tạo trong cơ sở dữ liệu đó.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| base_user_id| NULL| YES| int(10) unsigned| MUL| | ID người dùng|
| method| NULL| YES| varchar(50)| | | Phương thức JSON-RPC|
| tool| NULL| YES| varchar(100)| MUL| | Tên công cụ|
| status| | NO| varchar(16)| MUL| | Kết quả (ok, tool_error, error, refused)|
| reason| NULL| YES| varchar(255)| | | Lý do lỗi hoặc từ chối|
| rpc_code| NULL| YES| int(11)| | | Mã lỗi JSON-RPC|
| duration_ms| NULL| YES| int(10) unsigned| | | Thời gian (mili giây)|
| result_bytes| NULL| YES| int(10) unsigned| | | Kích thước phản hồi (byte)|
| args| NULL| YES| varchar(1000)| | | Tham số (giá trị bí mật được che)|
| ip| NULL| YES| varchar(45)| | | Địa chỉ IP|
| created_at| NULL| YES| timestamp| MUL| | Ngày giờ tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| mcp_logs_base_user_id_created_at_index| base_user_id,created_at| | |
| mcp_logs_created_at_index| created_at| | |
| mcp_logs_status_created_at_index| status,created_at| | |
| mcp_logs_tool_created_at_index| tool,created_at| | |

## meili_dictionaries
Bảng quản lý từ điển (từ đồng nghĩa và stop word) của tìm kiếm Meilisearch.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| type| 'synonym'| NO| varchar(20)| | | Loại (synonym: từ đồng nghĩa, stopword)|
| word| | NO| varchar(255)| | | Từ|
| synonyms| NULL| YES| text| | | Từ đồng nghĩa (phân cách bằng dấu phẩy hoặc xuống dòng)|
| order| 0| NO| int(11)| | | Thứ tự|
| enabled| 1| NO| tinyint(1)| | | 1: Bật|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## meili_filter_settings
Bảng quản lý các cột dùng cho bộ lọc của tìm kiếm Meilisearch.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| custom_table_id| | NO| int(10) unsigned| MUL| | ID của bảng tùy chỉnh|
| column_name| | NO| varchar(40)| | | Tên cột (chữ và số)|
| alias| NULL| YES| varchar(40)| | | Bí danh. Các cột cùng bí danh được gộp thành một bộ lọc|
| filter_type| 'equality'| NO| varchar(20)| | | Loại bộ lọc (equality: khớp, range: khoảng)|
| mode| 'include'| NO| varchar(20)| | | include: thêm vào, exclude: loại ra|
| view_label| NULL| YES| varchar(255)| | | Tên hiển thị|
| order| 0| NO| int(11)| | | Thứ tự|
| enabled| 1| NO| tinyint(1)| | | 1: Bật|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| meili_filter_settings_custom_table_id_column_name_unique| custom_table_id,column_name| UNIQUE| |

## meili_saved_searches
Bảng quản lý các tìm kiếm đã lưu của Meilisearch.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| name| | NO| varchar(100)| | | Tên|
| owner_user_id| | NO| int(10) unsigned| MUL| | ID người dùng sở hữu|
| query| NULL| YES| text| | | Từ khóa tìm kiếm|
| filters| NULL| YES| longtext| | | Điều kiện lọc (JSON)|
| share_type| 'personal'| NO| varchar(20)| | | Phạm vi chia sẻ (personal, all, role_group, organization)|
| share_targets| NULL| YES| longtext| | | ID của nhóm vai trò hoặc tổ chức được chia sẻ (JSON)|
| order| 0| NO| int(11)| | | Thứ tự|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| meili_saved_searches_owner_user_id_index| owner_user_id| | |

## migrations
Bảng quản lý tình trạng migration của cơ sở dữ liệu.  
<span class="red bold">※ Tuyệt đối không xóa, không thay đổi nội dung, v.v.</span>
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| migration| | NO| varchar(255)| | | Tên tệp migration|
| batch| | NO| int(11)| | | |

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## notifies
Bảng quản lý cài đặt thông báo.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| target_id| NULL| YES| int(10) unsigned| MUL| | ID của đối tượng thông báo (bảng tùy chỉnh, quy trình làm việc)|
| notify_name| NULL| YES| varchar(256)| | | Tên thông báo (chữ và số)|
| notify_view_name| | NO| varchar(256)| | | Tên hiển thị thông báo|
| active_flg| 1| NO| tinyint(1)| | | 1: Bật|
| custom_table_id| | NO| int(10) unsigned| | | (dự định bỏ)|
| workflow_id| NULL| YES| int(10) unsigned| | | (dự định bỏ)|
| custom_view_id| NULL| YES| int(10) unsigned| | | ID của chế độ xem điều kiện|
| notify_trigger| | NO| int(11)| | | Thời điểm kích hoạt|
| trigger_settings| NULL| YES| longtext| | | Cài đặt thời điểm kích hoạt (bảng riêng)|
| notify_actions| NULL| YES| varchar(50)| | | (dự định bỏ)|
| action_settings| NULL| YES| longtext| | | Cài đặt hành động thông báo (bảng riêng)|
| mail_template_id| NULL| YES| int(11)| | | ID của mẫu thông báo|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| notifies_suuid_index| suuid| | |
| notifies_target_id_index| target_id| | |
| PRIMARY| id| UNIQUE| |

#### Cài đặt thời điểm kích hoạt
| Khóa | Ghi chú | 
|---|---|
| notify_target_column| ID của cột ngày đối tượng| 
| notify_target_table_id| ID bảng của cột ngày đối tượng| 
| view_pivot_column_id| ID của cột khóa tham chiếu| 
| view_pivot_table_id| ID bảng của cột khóa tham chiếu| 
| notify_day| Ngày thông báo (giá trị cộng trừ)| 
| notify_beforeafter| Thông báo trước hay sau (-1: trước, 1: sau)| 
| notify_hour| Giờ thông báo| 
| notify_saved_trigger| Cài đặt điều kiện thông báo| 
| notify_myself| 1: Thông báo cả cho người thực hiện| 
| notify_button_name| Tên hiển thị của nút| 

#### Cài đặt hành động thông báo
| Khóa | Ghi chú | 
|---|---|
| notify_action| Hành động thực hiện (*)| 
| notify_action_target| Đối tượng nhận thông báo| 
| webhook_url| Webhook URL| 
| mention_here| 1: Thông báo cho tất cả thành viên| 
| target_emails| Địa chỉ email nhận| 

*) 1: Email, 2: Cảnh báo trong hệ thống, 3: Thông báo Slack, 4: Thông báo Microsoft Teams

## notify_navbars
Bảng lưu dữ liệu thông báo hiển thị ở thanh điều hướng và danh sách thông báo.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| notify_id| | NO| int(10) unsigned| MUL| | ID của cài đặt thông báo|
| parent_type| NULL| YES| varchar(255)| MUL| | Tên bảng của dữ liệu đối tượng (chữ và số)|
| parent_id| NULL| YES| bigint(20) unsigned| | | ID của dữ liệu đối tượng|
| target_user_id| | NO| int(10) unsigned| MUL| | ID người dùng nhận thông báo|
| trigger_user_id| NULL| YES| int(10) unsigned| | | ID người dùng đã thực hiện thao tác kích hoạt thông báo|
| notify_subject| NULL| YES| varchar(200)| | | Tiêu đề thông báo|
| notify_body| NULL| YES| varchar(2000)| | | Nội dung thông báo|
| read_flg| 0| NO| tinyint(1)| MUL| | 1: Đã đọc|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| notify_navbars_notify_id_index| notify_id| | |
| notify_navbars_parent_type_parent_id_index| parent_type,parent_id| | |
| notify_navbars_read_flg_index| read_flg| | |
| notify_navbars_target_user_id_index| target_user_id| | |
| PRIMARY| id| UNIQUE| |

## oauth_access_tokens
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| varchar(100)| PRI| | |
| user_id| NULL| YES| int(11)| MUL| | |
| client_id| | NO| char(36)| | | |
| name| NULL| YES| varchar(255)| | | |
| scopes| NULL| YES| text| | | |
| revoked| | NO| tinyint(1)| | | |
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| expires_at| NULL| YES| datetime| | | |

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| oauth_access_tokens_user_id_index| user_id| | |
| PRIMARY| id| UNIQUE| |

## oauth_api_keys
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| char(36)| PRI| | |
| client_id| | NO| char(36)| | | |
| key| | NO| varchar(100)| MUL| | |

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| oauth_api_keys_key_index| key| | |
| PRIMARY| id| UNIQUE| |

## oauth_auth_codes
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| varchar(100)| PRI| | |
| user_id| | NO| int(11)| | | |
| client_id| | NO| char(36)| | | |
| scopes| NULL| YES| text| | | |
| revoked| | NO| tinyint(1)| | | |
| expires_at| NULL| YES| datetime| | | |

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## oauth_clients
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| char(36)| PRI| | |
| user_id| NULL| YES| int(11)| MUL| | |
| name| | NO| varchar(255)| | | |
| secret| | NO| varchar(100)| | | |
| provider| NULL| YES| varchar(255)| | | |
| redirect| | NO| text| | | |
| personal_access_client| | NO| tinyint(1)| | | |
| password_client| | NO| tinyint(1)| | | |
| api_key_client| 0| NO| tinyint(1)| | | |
| revoked| | NO| tinyint(1)| | | |
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| oauth_clients_user_id_index| user_id| | |
| PRIMARY| id| UNIQUE| |

## oauth_personal_access_clients
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| client_id| | NO| char(36)| MUL| | |
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| oauth_personal_access_clients_client_id_index| client_id| | |
| PRIMARY| id| UNIQUE| |

## oauth_refresh_tokens
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| varchar(100)| PRI| | |
| access_token_id| | NO| varchar(100)| MUL| | |
| revoked| | NO| tinyint(1)| | | |
| expires_at| NULL| YES| datetime| | | |

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| oauth_refresh_tokens_access_token_id_index| access_token_id| | |
| PRIMARY| id| UNIQUE| |

## password_histories
Bảng lưu lịch sử thay đổi mật khẩu.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| login_user_id| | NO| int(10) unsigned| MUL| | ID người dùng đối tượng|
| password| | NO| varchar(1000)| | | Mật khẩu|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| password_histories_login_user_id_index| login_user_id| | |
| PRIMARY| id| UNIQUE| |

## password_resets
Bảng cũ dùng cho đặt lại mật khẩu. Chỉ ứng dụng tạo từ skeleton Laravel 9 trở về trước mới có bảng này, và Exment không còn dùng nó: Exment dùng password_reset_tokens.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| email| | NO| varchar(255)| MUL| | Địa chỉ email|
| token| | NO| varchar(255)| | | Access token tạm thời|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| password_resets_email_index| email| | |

## password_reset_tokens
Quản lý dữ liệu tạm thời khi thực hiện đặt lại mật khẩu. Exment dùng bảng này.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| email| | NO| varchar(255)| PRI| | Địa chỉ email|
| token| | NO| varchar(255)| | | Access token tạm thời|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| email| UNIQUE| |

## permission_change_logs
Bảng lưu lịch sử thay đổi của nhóm vai trò (thêm hoặc xóa quyền và thành viên).  
Khi đặt kết nối cơ sở dữ liệu cho log (EXMENT_LOG_DB_CONNECTION), bảng được tạo trong cơ sở dữ liệu đó.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| role_group_id| NULL| YES| int(10) unsigned| MUL| | ID nhóm vai trò|
| role_group_name| NULL| YES| varchar(256)| | | Tên nhóm vai trò tại thời điểm đó|
| change| | NO| varchar(16)| | | Thay đổi (added, removed)|
| kind| | NO| varchar(16)| | | Loại (group, permission, member)|
| role_type| NULL| YES| varchar(8)| | | Loại quyền (0: hệ thống, 1: bảng, 3: plugin)|
| target_type| NULL| YES| varchar(32)| | | Loại thành viên (user, organization)|
| target_id| NULL| YES| int(10) unsigned| | | ID của bảng, plugin, người dùng hoặc tổ chức|
| permission| NULL| YES| varchar(64)| | | Quyền|
| changed_user_id| NULL| YES| int(10) unsigned| | | ID người thay đổi (NULL: job hoặc console)|
| source| NULL| YES| varchar(32)| | | Nguồn (page, api, plugin, ...)|
| created_at| NULL| YES| timestamp| MUL| | Ngày giờ tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| permission_change_logs_created_at_index| created_at| | |
| permission_change_logs_role_group_id_created_at_index| role_group_id,created_at| | |

## plugins
Bảng quản lý plugin.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| uuid| | NO| varchar(255)| UNI| | Chuỗi ngẫu nhiên duy nhất|
| plugin_name| | NO| varchar(256)| MUL| | Tên plugin (chữ và số)|
| plugin_view_name| | NO| varchar(256)| | | Tên hiển thị của plugin|
| author| NULL| YES| varchar(256)| | | Tác giả|
| plugin_types| NULL| YES| varchar(255)| | | Loại plugin|
| version| NULL| YES| varchar(128)| | | Phiên bản|
| description| NULL| YES| varchar(1000)| | | Mô tả|
| active_flg| 1| NO| tinyint(1)| | | 1: Bật|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| custom_options| NULL| YES| longtext| | | Cài đặt tùy chọn riêng|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| plugins_plugin_name_index| plugin_name| | |
| plugins_uuid_unique| uuid| UNIQUE| |
| PRIMARY| id| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Loại plugin | Ghi chú | 
|---|---|---|
| target_tables| Nút, Sự kiện, Trigger, Tài liệu, Nhập, Xuất, Kiểm tra hợp lệ, Chế độ xem| Tên bảng đối tượng (chữ và số)| 
| event_triggers| Nút, Sự kiện, Trigger| Thời điểm kích hoạt| 
| icon| Trang, Chế độ xem, Nút, Trigger, Tài liệu, Xuất| Biểu tượng của nút| 
| label| Trang, Chế độ xem, Nút, Trigger, Tài liệu, Xuất| Nhãn nút| 
| button_class| Trang, Chế độ xem, Nút, Trigger, Tài liệu| Class HTML của nút| 
| uri| API, Trang| URI| 
| endpoint_page| Trang| Endpoint (trang)| 
| endpoint_api| API| Endpoint (API)| 
| batch_hour| Batch| Thời gian chạy batch (giờ)| 
| batch_cron| Batch| Cron chạy batch| 
| command_only| Batch| 1: Chỉ chạy bằng lệnh| 
| grid_menu_title| Chế độ xem| Tiêu đề trong menu| 
| grid_menu_description| Chế độ xem| Mô tả trong menu| 
| all_user_enabled| Trang, Trigger, Tài liệu, API, Bảng điều khiển, Nhập, Xuất, Nút| 1: Tất cả người dùng đều có thể sử dụng| 
| export_types| Xuất| Loại xuất| 
| export_description| Xuất| Mô tả| 

## postal_codes
Bảng lưu dữ liệu mã bưu chính của Japan Post đã nhập vào máy chủ.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| import_id| | NO| int(10) unsigned| MUL| | ID của lần nhập|
| kind| 1| NO| tinyint(3) unsigned| | | 1: Khu vực (KEN_ALL), 2: Văn phòng (JIGYOSYO)|
| postal_code| | NO| varchar(7)| | | Mã bưu chính|
| jis_code| NULL| YES| varchar(5)| | | Mã đơn vị hành chính|
| prefecture| | NO| varchar(10)| | | Tỉnh|
| city| | NO| varchar(100)| | | Thành phố|
| town| NULL| YES| varchar(255)| | | Khu phố|
| town_note| NULL| YES| varchar(255)| | | Ghi chú khu phố|
| street| NULL| YES| varchar(255)| | | Số nhà (văn phòng)|
| office_name| NULL| YES| varchar(255)| | | Tên văn phòng|
| prefecture_kana| NULL| YES| varchar(20)| | | Tỉnh (kana)|
| city_kana| NULL| YES| varchar(100)| | | Thành phố (kana)|
| town_kana| NULL| YES| varchar(255)| | | Khu phố (kana)|
| office_kana| NULL| YES| varchar(255)| | | Tên văn phòng (kana)|
| search_text| NULL| YES| varchar(500)| | | Chuỗi dùng để tìm theo địa chỉ|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| postal_codes_import_id_postal_code_index| import_id,postal_code| | |

## public_forms
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| uuid| | NO| char(36)| UNI| | Chuỗi ngẫu nhiên duy nhất|
| custom_form_id| | NO| int(10) unsigned| MUL| | ID của biểu mẫu tùy chỉnh|
| public_form_view_name| | NO| varchar(256)| | | Tên hiển thị biểu mẫu công khai|
| active_flg| 0| NO| tinyint(1)| | | 1: Bật|
| proxy_user_id| | NO| int(10) unsigned| MUL| | ID của người thực hiện|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| public_forms_custom_form_id_foreign| custom_form_id| | |
| public_forms_proxy_user_id_index| proxy_user_id| | |
| public_forms_uuid_unique| uuid| UNIQUE| |

#### Các cài đặt tùy chọn
| Khóa | Tab | Ghi chú | 
|---|---|---|
| validity_period_start| Cài đặt cơ bản| Thời hạn công khai (from)| 
| validity_period_end| Cài đặt cơ bản| Thời hạn công khai (to)| 
| use_header| Cài đặt thiết kế| 1: Sử dụng đầu trang| 
| header_background_color| Cài đặt thiết kế| Đầu trang - Màu nền| 
| header_logo| Cài đặt thiết kế| Đầu trang - Logo| 
| header_label| Cài đặt thiết kế| Chuỗi ký tự đầu trang| 
| header_text_color| Cài đặt thiết kế| Màu chữ đầu trang| 
| background_color_outer| Cài đặt thiết kế| Màu nền - Khung ngoài| 
| background_color| Cài đặt thiết kế| Màu nền| 
| use_footer| Cài đặt thiết kế| 1: Sử dụng chân trang| 
| footer_label| Cài đặt thiết kế| Chuỗi ký tự chân trang| 
| footer_text_color| Cài đặt thiết kế| Màu chữ chân trang| 
| use_confirm| Cài đặt xác nhận / hoàn tất trả lời| 1: Sử dụng xác nhận trả lời| 
| confirm_title| Cài đặt xác nhận / hoàn tất trả lời| Tiêu đề xác nhận| 
| confirm_text| Cài đặt xác nhận / hoàn tất trả lời| Văn bản xác nhận| 
| complete_title| Cài đặt xác nhận / hoàn tất trả lời| Tiêu đề hoàn tất| 
| complete_text| Cài đặt xác nhận / hoàn tất trả lời| Văn bản hoàn tất| 
| complete_link_url| Cài đặt xác nhận / hoàn tất trả lời| URL liên kết khi hoàn tất| 
| complete_link_text| Cài đặt xác nhận / hoàn tất trả lời| Văn bản liên kết khi hoàn tất| 
| use_notify_complete_user| Cài đặt xác nhận / hoàn tất trả lời| 1: Gửi thông báo hoàn tất cho người dùng thông thường| 
| use_notify_complete_admin| Cài đặt xác nhận / hoàn tất trả lời| 1: Gửi thông báo hoàn tất cho quản trị viên| 
| error_title| Cài đặt lỗi| Tiêu đề lỗi| 
| error_text| Cài đặt lỗi| Văn bản lỗi| 
| error_link_url| Cài đặt lỗi| URL liên kết khi lỗi| 
| error_link_text| Cài đặt lỗi| Văn bản liên kết khi lỗi| 
| use_notify_error| Cài đặt lỗi| 1: Gửi thông báo lỗi| 
| custom_css| CSS / Javascript| CSS tùy chỉnh| 
| plugin_css| CSS / Javascript| Plugin (CSS)| 
| custom_js| CSS / Javascript| Javascript tùy chỉnh| 
| plugin_js| CSS / Javascript| Plugin (Javascript)| 
| use_default_query| Cài đặt tùy chọn| 1: Cho phép đặt giá trị mặc định từ URL| 
| analytics_tag| Cài đặt tùy chọn| Google Analytics| 
| use_recaptcha| Cài đặt tùy chọn| 1: Sử dụng Google reCAPTCHA| 

## revisions
Bảng lưu lịch sử cập nhật.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| revisionable_type| | NO| varchar(255)| MUL| | Tên bảng đối tượng (chữ và số)|
| revisionable_id| | NO| int(11)| MUL| | ID của dữ liệu đối tượng|
| revision_no| 0| NO| int(10) unsigned| | | Số phiên bản sửa đổi|
| key| | NO| varchar(255)| MUL| | Khóa của mục đối tượng|
| old_value| NULL| YES| text| | | Giá trị trước khi thay đổi|
| new_value| NULL| YES| text| | | Giá trị sau khi thay đổi|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| deleted_at| NULL| YES| timestamp| | | Ngày giờ xóa|
| create_user_id| NULL| YES| int(11)| | | ID người tạo|
| delete_user_id| NULL| YES| int(11)| | | ID người xóa|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| revisions_key_index| key| | |
| revisions_revisionable_id_revisionable_type_index| revisionable_id,revisionable_type| | |
| revisions_revisionable_type_created_at_index| revisionable_type,created_at| | |
| revisions_suuid_index| suuid| | |

## role_groups
Bảng quản lý nhóm vai trò.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| role_group_name| | NO| varchar(256)| UNI| | Tên nhóm vai trò (chữ và số)|
| role_group_view_name| | NO| varchar(256)| | | Tên hiển thị nhóm vai trò|
| role_group_order| 0| NO| int(11)| MUL| | Thứ tự|
| description| NULL| YES| varchar(1000)| | | Mô tả|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| role_groups_role_group_name_unique| role_group_name| UNIQUE| |
| role_groups_role_group_order_index| role_group_order| | |

## role_group_permissions
Bảng con của nhóm vai trò. Quản lý cài đặt quyền.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| role_group_id| | NO| int(10) unsigned| MUL| | ID nhóm vai trò|
| role_group_permission_type| | NO| varchar(255)| MUL| | Loại quyền (*)|
| role_group_target_id| NULL| YES| int(11)| MUL| | ID của mục được áp dụng quyền|
| permissions| NULL| YES| longtext| | | Các thao tác được phép|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

*) 0: Hệ thống, 1: Bảng, 3: Plugin

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| role_group_permissions_role_group_id_foreign| role_group_id| | |
| role_group_permissions_role_group_permission_type_index| role_group_permission_type| | |
| role_group_permissions_role_group_target_id_index| role_group_target_id| | |

## role_group_user_organizations
Bảng con của nhóm vai trò. Quản lý người dùng và tổ chức thuộc nhóm vai trò.

### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| role_group_id| | NO| int(10) unsigned| MUL| | ID nhóm vai trò|
| role_group_user_org_type| | NO| varchar(255)| MUL| | Loại người dùng/tổ chức|
| role_group_target_id| NULL| YES| int(11)| MUL| | ID của người dùng hoặc tổ chức đối tượng|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| role_group_user_organizations_role_group_id_foreign| role_group_id| | |
| role_group_user_organizations_role_group_target_id_index| role_group_target_id| | |
| role_group_user_organizations_role_group_user_org_type_index| role_group_user_org_type| | |

## scheduled_job_runs
Bảng lưu các lần chạy của job theo lịch. Chỉ giữ các lần chạy gần nhất của mỗi job.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| job_key| | NO| varchar(191)| MUL| | Tên job (ví dụ: exment:schedule)|
| command| NULL| YES| varchar(1000)| | | Lệnh|
| started_at| NULL| YES| datetime| | | Ngày giờ bắt đầu|
| finished_at| NULL| YES| datetime| | | Ngày giờ kết thúc|
| duration_ms| NULL| YES| bigint(20) unsigned| | | Thời gian (mili giây)|
| result| | NO| varchar(16)| | | Kết quả (running, success, failed, skipped)|
| exit_code| NULL| YES| int(11)| | | Mã kết thúc|
| output_tail| NULL| YES| text| | | Phần cuối của đầu ra (tối đa 4 KB)|
| triggered_by| 'system'| NO| varchar(32)| | | Người chạy (system hoặc ID người dùng)|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| scheduled_job_runs_job_key_id_index| job_key,id| | |

## sync_connections
Bảng quản lý các kết nối đến dịch vụ khác cho đồng bộ dữ liệu.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| name| | NO| varchar(100)| | | Tên|
| connector| | NO| varchar(40)| | | Loại connector|
| settings| NULL| YES| longtext| | | Cài đặt (JSON)|
| secrets| NULL| YES| longtext| | | Giá trị bí mật (mã hóa từng giá trị, JSON)|
| enabled| 0| NO| tinyint(1)| | | 1: Bật|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |

## sync_links
Bảng quản lý liên kết giữa mục của dịch vụ khác và bản ghi, cho đồng bộ dữ liệu.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| sync_mapping_id| | NO| int(10) unsigned| MUL| | ID của ánh xạ|
| remote_id| | NO| varchar(191)| | | ID của mục ở phía bên kia|
| custom_value_id| NULL| YES| bigint(20) unsigned| | | ID của dữ liệu|
| remote_url| NULL| YES| text| | | URL của mục ở phía bên kia|
| remote_updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật ở phía bên kia|
| local_updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật trong Exment|
| hash| NULL| YES| varchar(64)| | | Giá trị băm của nội dung|
| remote_deleted_at| NULL| YES| timestamp| | | Ngày giờ bị xóa ở phía bên kia|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| sync_links_sync_mapping_id_custom_value_id_index| sync_mapping_id,custom_value_id| | |
| sync_links_sync_mapping_id_remote_id_unique| sync_mapping_id,remote_id| UNIQUE| |

## sync_mappings
Bảng quản lý ánh xạ giữa đơn vị của dịch vụ khác và bảng, cho đồng bộ dữ liệu.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| sync_connection_id| | NO| int(10) unsigned| MUL| | ID của kết nối|
| name| | NO| varchar(100)| | | Tên|
| remote_object| | NO| varchar(255)| | | Đơn vị của dịch vụ khác|
| remote_label| NULL| YES| varchar(255)| | | Tên hiển thị của đơn vị|
| custom_table_id| | NO| int(10) unsigned| | | ID của bảng tùy chỉnh|
| direction| 'import'| NO| varchar(16)| | | Chiều (import)|
| interval_minutes| 30| NO| int(10) unsigned| | | Khoảng thời gian chạy (phút)|
| conflict_rule| 'remote'| NO| varchar(16)| | | Khi xung đột (remote, local, newer)|
| delete_rule| 'mark'| NO| varchar(16)| | | Khi bị xóa ở phía bên kia (mark, delete)|
| field_map| NULL| YES| longtext| | | Ánh xạ trường (JSON)|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn|
| enabled| 0| NO| tinyint(1)| | | 1: Bật|
| cursor| NULL| YES| text| | | Vị trí tiếp tục|
| next_run_at| NULL| YES| timestamp| | | Ngày giờ chạy tiếp theo|
| last_run_at| NULL| YES| timestamp| | | Ngày giờ chạy gần nhất|
| failures| 0| NO| int(10) unsigned| | | Số lần thất bại liên tiếp|
| deletes_checked_at| NULL| YES| timestamp| | | Ngày giờ kiểm tra việc xóa|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| sync_mappings_sync_connection_id_index| sync_connection_id| | |

## sync_runs
Bảng lưu các lần chạy đồng bộ dữ liệu.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| sync_mapping_id| | NO| int(10) unsigned| MUL| | ID của ánh xạ|
| dry_run| 0| NO| tinyint(1)| | | 1: Chạy thử|
| trigger| | NO| varchar(16)| | | Kích hoạt (schedule, manual)|
| status| | NO| varchar(16)| | | Trạng thái (running, succeeded, partial, failed)|
| counts| NULL| YES| longtext| | | Số lượng (JSON)|
| message| NULL| YES| text| | | Thông báo|
| cursor| NULL| YES| text| | | Vị trí tiếp tục|
| started_at| NULL| YES| timestamp| | | Ngày giờ bắt đầu|
| finished_at| NULL| YES| timestamp| | | Ngày giờ kết thúc|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| sync_runs_sync_mapping_id_index| sync_mapping_id| | |

## sync_run_errors
Bảng lưu các lỗi xảy ra khi chạy đồng bộ dữ liệu.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| sync_run_id| | NO| bigint(20) unsigned| MUL| | ID của lần chạy|
| remote_id| NULL| YES| varchar(191)| | | ID của mục ở phía bên kia|
| message| | NO| text| | | Thông báo lỗi|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| sync_run_errors_sync_run_id_index| sync_run_id| | |

## systems
Bảng quản lý cài đặt hệ thống.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| system_name| | NO| varchar(255)| PRI| | Tên cài đặt hệ thống (chữ và số)|
| system_value| NULL| YES| text| | | Giá trị cài đặt|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| system_name| UNIQUE| |

## user_api_keys
Bảng quản lý API key của người dùng. Chỉ lưu giá trị băm, không lưu chính key.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| bigint(20) unsigned| PRI| auto_increment| Khóa chính|
| user_id| | NO| bigint(20) unsigned| MUL| | ID người dùng|
| login_user_id| NULL| YES| bigint(20) unsigned| | | ID người dùng đăng nhập|
| name| | NO| varchar(256)| | | Tên|
| key_prefix| | NO| varchar(32)| | | Các ký tự đầu của key (để phân biệt)|
| key_hash| | NO| varchar(64)| UNI| | SHA-256 của key|
| scopes| | NO| text| | | Phạm vi API (JSON)|
| tables| NULL| YES| text| | | Các bảng được dùng (JSON; NULL: tất cả)|
| allowed_ips| NULL| YES| text| | | Địa chỉ IP được phép (mỗi dòng một; trống: bất kỳ)|
| client_cert_fingerprint| NULL| YES| varchar(64)| | | Fingerprint của chứng chỉ client cần có|
| expires_at| | NO| datetime| | | Ngày giờ hết hạn|
| last_used_at| NULL| YES| datetime| | | Ngày giờ dùng gần nhất|
| last_used_ip| NULL| YES| varchar(64)| | | Địa chỉ IP dùng gần nhất|
| use_count| 0| NO| bigint(20) unsigned| | | Số lần dùng|
| last_refused_at| NULL| YES| datetime| | | Ngày giờ bị từ chối gần nhất|
| last_refused_reason| NULL| YES| varchar(32)| | | Lý do bị từ chối gần nhất|
| revoked_at| NULL| YES| datetime| | | Ngày giờ vô hiệu hóa|
| revoked_user_id| NULL| YES| bigint(20) unsigned| | | ID người dùng đã vô hiệu hóa|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| bigint(20) unsigned| | | ID người tạo|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| user_api_keys_key_hash_unique| key_hash| UNIQUE| |
| user_api_keys_user_id_index| user_id| | |

## user_settings
Bảng quản lý cài đặt của từng người dùng đăng nhập.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| base_user_id| | NO| int(10) unsigned| MUL| | ID người dùng|
| settings| NULL| YES| longtext| | | Các giá trị cài đặt|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| user_settings_base_user_id_index| base_user_id| | |

## workflows
Bảng quản lý cài đặt quy trình làm việc.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| workflow_type| 0| NO| int(11)| | | Loại quy trình làm việc (0: dùng chung, 1: chỉ dùng cho bảng)|
| workflow_view_name| | NO| varchar(30)| | | Tên hiển thị quy trình làm việc|
| start_status_name| | NO| varchar(30)| | | Tên trạng thái bắt đầu|
| setting_completed_flg| 0| NO| tinyint(1)| | | 1: Đã hoàn tất cài đặt|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| deleted_at| NULL| YES| timestamp| | | Ngày giờ xóa|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| workflows_suuid_index| suuid| | |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| workflow_edit_flg| 1: Cấp quyền chỉnh sửa cho người làm việc tiếp theo| 

## workflow_actions
Bảng con của cài đặt quy trình làm việc. Quản lý cài đặt hành động.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| workflow_id| | NO| int(10) unsigned| MUL| | ID của quy trình làm việc|
| status_from| | NO| varchar(255)| | | Trạng thái trước khi thực hiện (start hoặc ID)|
| action_name| | NO| varchar(30)| | | Tên hành động|
| ignore_work| 0| NO| tinyint(1)| MUL| | 1: Hành động đặc biệt|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| deleted_at| NULL| YES| timestamp| | | Ngày giờ xóa|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| workflow_actions_ignore_work_index| ignore_work| | |
| workflow_actions_workflow_id_index| workflow_id| | |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| work_target_type| Cách chỉ định người làm việc (action_select: người thực hiện hành động trước chọn, fix: đặt trước, get_by_userinfo: lấy từ thông tin của người thực hiện)| 
| comment_type| Loại bình luận (required: bắt buộc, nullable: tùy chọn, not_use: không sử dụng)| 
| flow_next_type| Điều kiện để sang trạng thái tiếp theo (some: từ X người trở lên thực hiện, all: tất cả thực hiện)| 
| flow_next_count| Số người cần để sang trạng thái tiếp theo| 

## workflow_authorities
Bảng con của cài đặt hành động của quy trình làm việc. Quản lý những người dùng có thể thực hiện hành động.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| related_id| | NO| varchar(255)| MUL| | ID của đối tượng|
| related_type| | NO| varchar(255)| | | Loại đối tượng (người dùng, tổ chức, cột tùy chỉnh, hệ thống)|
| workflow_action_id| | NO| int(10) unsigned| MUL| | ID của cài đặt hành động|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| workflow_authorities_related_id_related_type_index| related_id,related_type| | |
| workflow_authorities_workflow_action_id_index| workflow_action_id| | |

## workflow_condition_headers
Bảng con của cài đặt hành động của quy trình làm việc. Quản lý cài đặt phân nhánh hành động.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| workflow_action_id| | NO| int(10) unsigned| MUL| | ID của cài đặt hành động|
| status_to| | NO| varchar(255)| | | ID trạng thái sau khi thực hiện|
| enabled_flg| 0| NO| tinyint(1)| | | 1: Bật|
| options| NULL| YES| longtext| | | Các cài đặt tùy chọn (bảng riêng)|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| workflow_condition_headers_workflow_action_id_index| workflow_action_id| | |

#### Các cài đặt tùy chọn
| Khóa | Ghi chú | 
|---|---|
| condition_join| Cách kết hợp điều kiện (and, or)| 

## workflow_statuses
Bảng con của cài đặt quy trình làm việc. Quản lý cài đặt trạng thái.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| workflow_id| | NO| int(10) unsigned| MUL| | ID của quy trình làm việc|
| status_type| 0| NO| int(10) unsigned| MUL| | (dự định bỏ)|
| order| | NO| int(10) unsigned| MUL| | Thứ tự sắp xếp|
| status_name| | NO| varchar(30)| | | Tên trạng thái|
| datalock_flg| 0| NO| tinyint(1)| | | 1: Không cho chỉnh sửa dữ liệu|
| completed_flg| 0| NO| tinyint(1)| | | 1: Trạng thái hoàn thành|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| workflow_statuses_order_index| order| | |
| workflow_statuses_status_type_index| status_type| | |
| workflow_statuses_workflow_id_index| workflow_id| | |

## workflow_tables
Bảng con của cài đặt quy trình làm việc. Quản lý cài đặt sử dụng.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| workflow_id| | NO| int(10) unsigned| MUL| | ID của quy trình làm việc|
| custom_table_id| NULL| YES| int(10) unsigned| MUL| | ID của bảng tùy chỉnh áp dụng|
| active_flg| 0| NO| tinyint(1)| | | 1: Sử dụng|
| active_start_date| NULL| YES| date| | | Ngày bắt đầu sử dụng|
| active_end_date| NULL| YES| date| | | Ngày kết thúc sử dụng|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| workflow_tables_custom_table_id_foreign| custom_table_id| | |
| workflow_tables_workflow_id_index| workflow_id| | |

## workflow_task_reads
Bảng quản lý, theo từng người dùng, các công việc workflow chưa xử lý đã xem hoặc đã bỏ khỏi danh sách.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| target_user_id| | NO| int(10) unsigned| MUL| | ID người dùng|
| custom_table_id| | NO| int(10) unsigned| MUL| | ID của bảng tùy chỉnh|
| morph_id| | NO| bigint(20) unsigned| | | ID của dữ liệu đích|
| hidden_flg| 0| NO| tinyint(1)| | | 1: Đã bỏ khỏi danh sách|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| | | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| wf_task_reads_table_morph| custom_table_id,morph_id| | |
| wf_task_reads_user_table_morph| target_user_id,custom_table_id,morph_id| UNIQUE| |

## workflow_values
Bảng quản lý lịch sử chạy quy trình làm việc đối với từng dữ liệu.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| id| | NO| int(10) unsigned| PRI| auto_increment| Khóa chính|
| suuid| | NO| varchar(20)| MUL| | Chuỗi ngẫu nhiên 20 ký tự|
| workflow_id| | NO| int(10) unsigned| MUL| | ID của quy trình làm việc|
| morph_type| | NO| varchar(255)| MUL| | Khóa polymorphic (loại)|
| morph_id| | NO| bigint(20) unsigned| | | Khóa polymorphic (ID)|
| workflow_action_id| NULL| YES| int(10) unsigned| MUL| | ID của cài đặt hành động|
| workflow_status_from_id| NULL| YES| int(10) unsigned| MUL| | ID trạng thái trước khi thực hiện|
| workflow_status_to_id| NULL| YES| int(10) unsigned| MUL| | ID trạng thái sau khi thực hiện|
| comment| NULL| YES| varchar(1000)| | | Ghi chú|
| action_executed_flg| 0| NO| tinyint(1)| MUL| | 1: Đang chạy quy trình làm việc|
| latest_flg| 0| NO| tinyint(1)| MUL| | 1: Dữ liệu mới nhất|
| created_at| NULL| YES| timestamp| | | Ngày giờ tạo|
| updated_at| NULL| YES| timestamp| | | Ngày giờ cập nhật|
| created_user_id| NULL| YES| int(10) unsigned| MUL| | ID người tạo|
| updated_user_id| NULL| YES| int(10) unsigned| | | ID người cập nhật|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| PRIMARY| id| UNIQUE| |
| workflow_values_action_executed_flg_index| action_executed_flg| | |
| workflow_values_created_user_id_index| created_user_id| | |
| workflow_values_latest_flg_index| latest_flg| | |
| workflow_values_morph_type_morph_id_index| morph_type,morph_id| | |
| workflow_values_suuid_index| suuid| | |
| workflow_values_workflow_action_id_index| workflow_action_id| | |
| workflow_values_workflow_id_index| workflow_id| | |
| workflow_values_workflow_status_from_id_index| workflow_status_from_id| | |
| workflow_values_workflow_status_to_id_index| workflow_status_to_id| | |

## workflow_value_authorities
Lưu người làm việc tiếp theo được chỉ định khi chạy quy trình làm việc.
### Định nghĩa bảng
| Tên cột | Mặc định | NULL | Kiểu | Khóa | Khác | Ghi chú 
|---|---|---|---|---|---|---|
| related_id| | NO| varchar(255)| MUL| | ID của đối tượng|
| related_type| | NO| varchar(255)| | | Loại đối tượng (người dùng, tổ chức, cột tùy chỉnh, hệ thống)|
| workflow_value_id| | NO| int(10) unsigned| MUL| | ID của lịch sử chạy quy trình làm việc|

### Thông tin INDEX
| Tên INDEX | Cột INDEX | UNIQUE |Ghi chú | 
|---|---|---|---|
| workflow_value_authorities_related_id_related_type_index| related_id,related_type| | |
| workflow_value_authorities_workflow_value_id_index| workflow_value_id| | |
