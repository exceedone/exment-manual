# Tài liệu tham khảo plugin
Trang này dành cho người phát triển plugin.  
Với từng loại plugin, trang này tổng hợp lớp cần kế thừa và các hàm, thuộc tính dùng được trong lớp đó.

- Về các hàm của bảng tùy chỉnh, cột tùy chỉnh và dữ liệu tùy chỉnh, vui lòng xem [Tài liệu tham khảo hàm](/vi/func_reference).
- Về giải thích chi tiết của plugin (trang CRUD), vui lòng xem [Tài liệu tham khảo plugin (trang CRUD)](/vi/plugin_reference_crud).
- Các lớp của thư viện màn hình quản trị được viết theo namespace của Exment v7.0.0 trở lên ("ExmentAdminCore\Admin"). Nếu bạn dùng v6.x trở xuống, hãy đọc thay thành "Encore\Admin". Chi tiết vui lòng xem [Cập nhật lên v7.0.0](/update/v7_0_0).



## Các mục của config.json
Các mục của `config.json` đặt trong tệp zip của plugin. Exment đọc nội dung này khi tải plugin lên.

| Mục | Bắt buộc | Loại dùng | Mô tả |
| ---- | ---- | ---- | ---- |
| plugin_name | ○ | tất cả | Tên của plugin. Viết bằng chữ cái, chữ số và `_` (không dùng `-` hay khoảng trắng). Namespace là `App\Plugins\(tên này ở dạng Pascal case)` |
| plugin_view_name | ○ | tất cả | Tên hiển thị trên màn hình |
| uuid | ○ | tất cả | ID để phân biệt plugin (36 ký tự). Khi `plugin_name` và `uuid` giống nhau, việc tải lên sẽ ghi đè plugin |
| plugin_type | | tất cả | Loại. Một trong `page`, `dashboard`, `view`, `crud`, `button`, `event`, `validator`, `batch`, `api`, `import`, `export`, `document`, `script`, `style`, `trigger`. Có thể viết nhiều loại, phân cách bằng dấu phẩy |
| description, author, version | | tất cả | Mô tả, tác giả, phiên bản. Hiển thị ở danh sách |
| route | | page, dashboard, api, view | Danh sách URL và hàm. Viết `uri`, `method` (`get`, `post`, `put`, `patch`, `delete`; có thể viết nhiều giá trị bằng mảng) và `function`. Khi không có GET với `uri` rỗng, mục này được tự động thêm (hàm được gọi: `index` với page và api, `body` với dashboard, `grid` với view). Mỗi URL cũng có thể có `middleware` (tên bí danh của middleware đã đăng ký) và `middleware_except` (cùng giá trị như hàng dưới) |
| middleware_except | | page, dashboard, api, view, crud | Middleware muốn bỏ qua. Chỉ viết được `admin.morph`, `admin.bootstrap`, `admin.bootstrap2`, `admin.pjax` (các giá trị khác bị bỏ qua). Dùng để làm nhanh các URL chỉ trả về JSON. Không bỏ qua được middleware về đăng nhập, quyền và nhật ký |
| uri | | page, api, crud | Phần của plugin trong URL. Khi không viết, là `plugin_name` ở dạng snake case. Có thể đổi sau trên màn hình |
| target_tables | | button, event, validator, import, export, document, view, trigger | Tên các bảng đối tượng (phân cách bằng dấu phẩy) |
| event_triggers | | button, event, trigger | Thời điểm chạy. Nút: `grid_menubutton`, `calendar_menubutton`, `form_menubutton_show`, `form_menubutton_create`, `form_menubutton_edit`. Sự kiện: `loading`, `loaded`, `saving`, `saved`, `deleted`, `workflow_action_executing`, `workflow_action_executed`, `notify_executing`, `notify_executed` |
| label, icon, button_class | | button, document, export, v.v. | Chữ, biểu tượng và class của nút |
| export_types | | export | Phạm vi có thể xuất: `all` (tất cả dữ liệu), `current_page` (trang đang hiển thị). Khi không viết là cả hai |
| export_description | | export | Mô tả trên màn hình xuất |
| batch_hour, batch_cron | | batch | Giờ chạy mỗi ngày (0 đến 23), hoặc biểu thức cron |
| command_only | | batch | Khi là `true`, không chạy theo lịch mà chỉ chạy bằng lệnh |
| cdns | | script, style | URL của các tệp đọc từ CDN (mảng) |
| all_user_enabled | | page, api, button, v.v. | Khi là `true`, tất cả người dùng đều dùng được |
| requirement | | tất cả | Kiểm tra các thư viện cần thiết. [Chi tiết](/vi/plugin_quickstart) |
| templates | | tất cả | Khi là `true`, cài cả các mẫu trong thư mục `templates`. [Chi tiết](/vi/plugin_quickstart) |
| storage_column_ready | | tất cả | Từ 8.0. Khi là `true`, các bảng mới mà plugin này tạo sẽ theo "cách lưu của bảng mới" của trang (cột vật lý). Nếu không viết, bảng là JSON. [Chi tiết](#storage-column-ready-va-storage-mode) |
| storage_mode | | tất cả | Từ 8.0. Khi là `json`, các bảng mà plugin này tạo luôn là JSON (mạnh hơn `storage_column_ready`) |
| storage_physical_only_ready | | tất cả | Từ 8.0. Khi là `true`, plugin khai báo rằng nó không đọc hoặc ghi trực tiếp JSON của các giá trị. Các bảng mới mà plugin này tạo chỉ dùng cột vật lý (không có bản sao JSON), và có thể dọn bản sao của các bảng mà plugin này sử dụng. Nếu không viết, plugin được coi là chưa sẵn sàng. |

- target_tables, event_triggers, label, icon, batch_hour, v.v. là giá trị ban đầu sau khi tải lên. Có thể đổi trên màn hình.
- Plugin mới cài bắt đầu ở trạng thái bật. Plugin chỉ có loại batch bắt đầu ở trạng thái tắt.
- Khi tải lên ghi đè, trạng thái bật/tắt và cài đặt riêng của plugin (`setCustomOptionForm`) được giữ nguyên. Các mục viết trong config.json trở về giá trị của config.json. Các mẫu trong `templates` được cài mà vẫn giữ các bảng, chế độ xem, biểu mẫu, v.v. mà quản trị viên đã thay đổi.
- Mọi tệp PHP đều có namespace `App\Plugins\(tên)` (trong thư mục con, tên thư mục theo sau). Các thư mục `resources`, `database`, `templates`, các tệp Blade và các tệp mã hóa bằng ionCube không được kiểm tra.
- Tệp Blade trong `resources/views` được đọc bằng `exment_(plugin_name ở dạng snake case)::`, và tệp ngôn ngữ trong `resources/lang` cũng bằng tên này. Trong lớp của page, dashboard, button, view và trang CRUD, viết `$this->pluginView('tên blade', $data)` thì đọc được Blade mà không cần viết tên này.
- Khi chỉ có một loại, tệp lớp là `Plugin.php`. Khi có nhiều loại phân cách bằng dấu phẩy, viết một tệp cho mỗi loại, như `PluginPage.php`, `PluginBatch.php` (cài đặt riêng của plugin đặt trong `PluginSetting.php`; xem [PluginSettingBase](#pluginsettingbase)).
- Migration của Laravel đặt trong `database/migrations` sẽ chạy khi tải plugin lên. Thông thường, [bảng tùy chỉnh](/vi/table) (trong mẫu) là đủ.

### storage_column_ready và storage_mode
Từ Exment 8.0, giá trị của bảng có thể được lưu cả trong cột vật lý (mỗi cột là một cột của cơ sở dữ liệu có kiểu riêng). Plugin ghi thẳng vào cơ sở dữ liệu có thể làm giá trị của cột vật lý bị sai, vì vậy bảng do plugin tạo chỉ dùng cột vật lý khi plugin khai báo là đã sẵn sàng.

- Chỉ áp dụng cho **các bảng mới** mà plugin này tạo (mẫu trong `templates`, và mẫu được nhập bởi mã cài đặt hoặc nâng cấp của plugin).
- Các bảng JSON đã có không thay đổi. Để chuyển sang cột vật lý, quản trị viên chuyển đổi trên màn hình chuyển đổi cách lưu.
- Khi có `"storage_mode": "json"`, bảng là JSON kể cả khi có `storage_column_ready`.

Trước khi viết `"storage_column_ready": true`, hãy kiểm tra tất cả các điểm sau.

1. Plugin không ghi thẳng vào bảng dữ liệu tùy chỉnh (bảng có tên bắt đầu bằng `exm__`): không dùng `DB::table(...)->insert / update`, SQL thô, hay `JSON_SET` trên `value`.
2. Mọi việc lưu đều qua model của Exment (`save()` của `CustomValue`) hoặc cách ghi hàng loạt của Exment (`ValueBulkWriter`).
3. Việc chuyển dữ liệu hoặc nhập dữ liệu buộc phải chèn hàng trực tiếp thì cũng ghi cột vật lý bằng phép chiếu của Exment (`Exceedone\Exment\Services\Storage\Projection`), như việc chuyển dữ liệu của ExmentPM.
4. Đã thử cài đặt, lưu, đọc, sắp xếp và lọc danh sách trên bảng dùng cột vật lý.

Quản trị viên vẫn có thể chuyển đổi bảng do plugin chưa khai báo tạo ra. Khi đó, hãy hỏi tác giả để chắc rằng plugin không ghi thẳng vào bảng rồi mới chuyển đổi.

#### storage_physical_only_ready

Trong Exment 8.0.0, bảng dùng cột vật lý có thể ở dạng "chỉ cột vật lý (không có bản sao JSON)" ([Quản lý tính năng](/vi/feature)). Ở bảng này, giá trị của các cột một giá trị không nằm trong JSON của các giá trị (`value`). Nếu đọc trực tiếp JSON, ví dụ bằng SQL với `value->cột`, các cột một giá trị sẽ có vẻ trống; và dòng có khóa của cột một giá trị được ghi vào JSON sẽ bị từ chối khi lưu.

- Chỉ khi viết cả `"storage_physical_only_ready": true` và `"storage_column_ready": true` thì các bảng mới mà plugin này tạo mới chỉ dùng cột vật lý. Nếu thiếu một trong hai, bảng dùng cột vật lý có bản sao (hoặc JSON).
- Quản trị viên không dọn được bản sao của bảng mà một plugin đang bật sử dụng (bảng trong `target_tables`, hoặc bảng do plugin đó tạo) khi plugin đó chưa khai báo (`php artisan exment:storage-clean` từ chối).
- Trước khi viết, ngoài các điểm 1 đến 3 ở trên, hãy kiểm tra rằng plugin không đọc trực tiếp JSON của các giá trị (`value->`, `json_extract`, chỉ đọc bằng `select('value')`, v.v.), và thử cài đặt, lưu, đọc, sắp xếp và lọc danh sách trên bảng chỉ dùng cột vật lý.

### Giá trị đưa vào cache (v8.0)
Khi plugin dùng `Cache::put` hoặc `Cache::remember`, chỉ đưa vào mảng và các giá trị như chuỗi, số (`->toArray()`, `->all()`; ngày giờ ở dạng chuỗi hoặc timestamp). Model, Collection và Carbon thì tạo lại sau khi đọc.

Trên trang mới cài bằng zip của v8.0 hoặc bộ khung (skeleton) của Laravel 13, và trên trang đã cập nhật bằng zip của v8.0, `config/cache.php` có `'serializable_classes' => false`. Ở các trang này, nếu đưa đối tượng vào, lần đầu khi `Cache::remember` tạo ra thì chạy được, nhưng lần sau đọc từ cache sẽ thành `__PHP_Incomplete_Class`. Trang cập nhật bằng composer vẫn giữ `config/cache.php` cũ nên không có thiết lập này.

~~~php
// Không dùng được: đưa Collection của model vào
$rows = Cache::remember('my_plugin.rows', 60, fn () => MyModel::all());

// Dùng được: đưa mảng vào
$rows = Cache::remember('my_plugin.rows', 60, fn () => MyModel::all()->toArray());
~~~

## PluginBase / Lớp dùng chung của plugin

##### Thuộc tính
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| plugin | Plugin | Instance Eloquent của plugin |
| pluginOptions | PluginOptionBase | Instance của lớp chứa các thuộc tính của plugin (kế thừa PluginOptionBase) |
| useCustomOption | bool | Có dùng cài đặt riêng của plugin hay không. Giá trị ban đầu là false |

※ Trước đây, các thuộc tính được định nghĩa trực tiếp trong lớp trừu tượng của từng loại plugin. Với cách này, tên có thể bị trùng với thuộc tính do người dùng tự định nghĩa.  
Vì vậy, các thuộc tính được thêm từ v4.2.2 trở đi được định nghĩa trong pluginOptions. Có thể truy cập bằng "$this->pluginOptions->tên thuộc tính". Các thuộc tính đã có vẫn dùng được như trước để giữ tính tương thích.

### Danh sách hàm

#### setCustomOptionForm
Định nghĩa cài đặt riêng của plugin. Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart).  

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| &$form | \ExmentAdminCore\Admin\Form | Instance biểu mẫu của thư viện màn hình quản trị (exment-admin-core; với v6.x trở xuống là laravel-admin) |

##### Giá trị trả về
Không có

##### Ví dụ sử dụng
Vui lòng xem [tại đây](/vi/plugin_quickstart).

---



## PluginApiBase
Lớp trừu tượng của plugin (API). Khi phát triển plugin API, hãy kế thừa lớp này.  
Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart_api).

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Controllers\ApiTrait

##### Thuộc tính
Không có

### Danh sách hàm

#### getRouteUri
Lấy endpoint của API riêng.

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| $endpoint | string | URL endpoint cần thêm. Giá trị ban đầu là null |


##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| string | Endpoint của API riêng |


---




## PluginBatchBase
Lớp trừu tượng của plugin (batch). Khi phát triển plugin batch, hãy kế thừa lớp này.  
Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart_batch).

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### Thuộc tính

##### PluginOptionBatch (kế thừa PluginOptionBase)
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| command_options | array | Các tham số dòng lệnh được truyền cho batch |

### Danh sách hàm

#### execute
Chạy batch. Hãy viết xử lý muốn chạy trong hàm này.

##### Tham số
Không có

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| bool,int,null | Trở thành mã thoát của lệnh. Không trả về gì hoặc true là 0 (thành công), false là 1 (thất bại), số thì là chính số đó |

---




## PluginButtonBase
Lớp trừu tượng của plugin (nút). Khi phát triển plugin nút, hãy kế thừa lớp này.  
Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart_button).

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginButtonTrait
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### Thuộc tính
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| custom_table | CustomTable | Instance của bảng tùy chỉnh |
| custom_value | CustomValue | Khi nút được bấm ở màn hình chi tiết: instance Eloquent của dữ liệu tùy chỉnh ở trang đó |
| selected_custom_values | Collection | Khi nút được bấm ở màn hình danh sách: collection các instance Eloquent của dữ liệu tùy chỉnh đã chọn (rỗng khi không chọn gì) |


### Danh sách hàm

#### execute
Chạy xử lý khi nút được bấm. Hãy viết xử lý muốn chạy trong hàm này.

##### Tham số
Không có

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| mixed | Khi không trả về gì, hiển thị "Đã thực hiện". false là lỗi, mảng là phản hồi cho màn hình (`result`, `toastr`, `swaltext`, `redirect`, v.v.), RedirectResponse thì chuyển đến URL đó, Response thì trả về nguyên như vậy |

---

#### enableRender
Trả về có hiển thị nút hay không. Dùng để ẩn nút tùy theo trạng thái dữ liệu.

##### Tham số
Không có

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| bool | Khi là false, nút không được hiển thị. Giá trị ban đầu là true |

---

#### render
Tự vẽ nút.  
Khi muốn nút có hình thức đặc biệt hoặc muốn nhúng script riêng, hãy viết trong hàm này.

##### Tham số
Không có

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| string,Renderable | Nút đã tự vẽ |


---



## PluginDashboardBase
Lớp trừu tượng của plugin (bảng điều khiển). Khi phát triển plugin bảng điều khiển, hãy kế thừa lớp này.  
Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart_dashboard).

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### Thuộc tính
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| dashboard_box | DashboardBox | Instance của box bảng điều khiển đã đặt |


### Danh sách hàm

#### header
Trả về HTML của phần đầu của box bảng điều khiển.  
Nếu muốn xuất HTML ở phần đầu, hãy thêm xử lý trả về HTML vào hàm này trong tệp plugin đã kế thừa.

##### Tham số
Không có

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| string | HTML của phần đầu |

---


#### body
Trả về HTML của phần thân của box bảng điều khiển.  
Nếu muốn xuất HTML ở phần thân, hãy thêm xử lý trả về HTML vào hàm này trong tệp plugin đã kế thừa.

##### Tham số
Không có

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| string | HTML của phần thân |

---


#### footer
Trả về HTML của phần chân của box bảng điều khiển.  
Nếu muốn xuất HTML ở phần chân, hãy thêm xử lý trả về HTML vào hàm này trong tệp plugin đã kế thừa.

##### Tham số
Không có

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| string | HTML của phần chân |

---

#### getDashboardUri
Lấy endpoint của từng box bảng điều khiển.  
Khi GET, POST, PUT, v.v. giá trị trong box bảng điều khiển, hãy dùng hàm này để lấy phần URI.

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| $endpoint | string | URL endpoint cần thêm. Giá trị ban đầu là null |

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| string | Endpoint tới box bảng điều khiển |


---



## PluginDocumentBase
Lớp trừu tượng của plugin (tài liệu). Khi phát triển plugin tài liệu, hãy kế thừa lớp này.  
Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart_document).

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### Thuộc tính
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| custom_table | CustomTable | Instance của bảng tùy chỉnh |
| custom_value | CustomValue | Instance của dữ liệu tùy chỉnh |
| document_value | CustomValue | Instance của dữ liệu tài liệu đã xuất (chỉ tham chiếu được trong hàm executed) |


### Danh sách hàm

#### (protected)executing
Hàm được gọi trước khi xuất tài liệu.  
Khi cần xử lý riêng, ví dụ muốn lưu giá trị vào dữ liệu tùy chỉnh trước khi chạy, hãy dùng hàm này.

##### Tham số
Không có

##### Giá trị trả về
Không có

---

#### (protected)executed
Hàm được gọi sau khi xuất tài liệu.  
Khi cần xử lý riêng, hãy dùng hàm này.

##### Tham số
Không có

##### Giá trị trả về
Không có

---

#### (protected)called
Hàm được gọi ngay sau khi đọc mẫu Excel (document.xlsx), trước khi ghi giá trị của dữ liệu.  
Dùng khi muốn thêm giá trị riêng vào trang tính.

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| $spreadsheet | \PhpOffice\PhpSpreadsheet\Spreadsheet | Workbook đang xuất |

##### Giá trị trả về
Không có

---

#### (protected)saving
Hàm được gọi sau khi ghi giá trị của dữ liệu, ngay trước khi lưu tệp.  
Dùng khi muốn chỉnh kết quả đã ghi.

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| $spreadsheet | \PhpOffice\PhpSpreadsheet\Spreadsheet | Workbook đang xuất |

##### Giá trị trả về
Không có

---




## PluginEventBase
Lớp trừu tượng của plugin (sự kiện). Khi phát triển plugin sự kiện, hãy kế thừa lớp này.  
Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart_event).

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginEventTrait

##### Thuộc tính
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| custom_table | CustomTable | Instance của bảng tùy chỉnh |
| custom_value | CustomValue | Instance Eloquent của dữ liệu tùy chỉnh (là null với sự kiện không liên quan đến dữ liệu tùy chỉnh) |
| isCreate | bool | Có phải dữ liệu tạo mới hay không |
| isDelete | bool | Có phải dữ liệu đã xóa hay không |
| isForceDelete | bool | Có phải dữ liệu bị xóa hoàn toàn hay không (sự kiện deleted) |
| workflow_action | WorkflowAction | Hành động quy trình làm việc đã chạy (chỉ với sự kiện quy trình làm việc) |
| notify | Notify | Thông báo đã chạy (chỉ với sự kiện thông báo) |

##### PluginOptionEvent (kế thừa PluginOptionBase)
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| is_modal | bool | Trang xảy ra sự kiện có phải là biểu mẫu modal hay không |
| event_type | PluginEventType | Loại sự kiện<br>(loading: khi tải, loaded: sau khi tải, saving: trước khi lưu, saved: sau khi lưu, deleted: sau khi xóa, workflow_action_executing: ngay trước khi chạy quy trình làm việc, workflow_action_executed: ngay sau khi chạy quy trình làm việc, notify_executing: ngay trước khi chạy thông báo, notify_executed: sau khi chạy thông báo) |
| page_type | PluginPageType | Loại trang xảy ra sự kiện<br>(list: màn hình danh sách, create: màn hình tạo mới, edit: màn hình chỉnh sửa, show: màn hình chi tiết) |


### Danh sách hàm

#### execute
Hãy viết xử lý muốn chạy khi sự kiện xảy ra trong hàm này.

##### Tham số
Không có

##### Giá trị trả về
Không có

---



## PluginExportBase
Lớp trừu tượng của plugin (xuất). Khi phát triển plugin xuất, hãy kế thừa lớp này.  
Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart_export).

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### Thuộc tính
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| custom_table | CustomTable | Instance của bảng tùy chỉnh |


### Danh sách hàm

#### defaultProvider
Hàm đặt provider xuất mặc định.  

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| default_provider | ProviderBase | Instance của provider xuất |


##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| PluginExportBase | Instance của lớp này |

---

#### viewProvider
Hàm đặt provider chế độ xem.  

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| view_provider | ProviderBase | Instance của provider chế độ xem dùng để xuất |


##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| PluginExportBase | Instance của lớp này |

---


#### execute
Hàm được gọi để xử lý xuất.  
Hãy viết xử lý xuất trong hàm này. Đây là hàm trừu tượng nên bắt buộc phải định nghĩa.

##### Tham số
Không có

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| string,mixed | Đường dẫn tạm của tệp đã tạo (như đường dẫn lấy bằng `getTmpFullPath()`). Tệp này được tải về, sau đó tự động bị xóa |

---


#### getFileName
Hàm đặt tên của tệp được tải về làm kết quả của xử lý xuất.  
Đây là hàm trừu tượng nên bắt buộc phải định nghĩa. Hãy viết cả kiểu trả về `: string` (`public function getFileName(): string`).

##### Tham số
Không có

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| string | Tên tệp tải về của kết quả xuất |


---

#### Các hàm khác có thể dùng
Các hàm có thể dùng trong execute.

| Tên | Giá trị trả về | Mô tả |
| ---- | ---- | ---- |
| (protected)getData() | array | Dữ liệu xuất. Với mỗi bản ghi, là mảng kết hợp có khóa là tên cột (`id`, `value.tên_cột`, `created_at`, v.v.) |
| (protected)getViewData() | array | Dữ liệu xuất theo các cột của chế độ xem hiện tại. Mảng kết hợp cho mỗi bản ghi |
| (protected)getRecords() | Collection | Collection dữ liệu tùy chỉnh cần xuất |
| getTmpFullPath() | string | Đường dẫn đầy đủ của tệp tạm. Mỗi lần gọi đều trả về cùng một đường dẫn |


---






## PluginImportBase
Lớp trừu tượng của plugin (nhập). Khi phát triển plugin nhập, hãy kế thừa lớp này.  
Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart_import).

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### Thuộc tính
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| custom_table | CustomTable | Instance của bảng tùy chỉnh |
| file | File | Tệp đã nhập từ màn hình |


### Danh sách hàm

#### execute
Hàm được gọi để xử lý nhập.  
Hãy thêm xử lý nhập vào hàm này.

##### Tham số
Không có

##### Giá trị trả về
Không có

---




## PluginPageBase
Lớp trừu tượng của plugin (trang). Khi phát triển plugin trang, hãy kế thừa lớp này.  
Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart_page).

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### Thuộc tính
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| showHeader | bool | Có hiển thị biểu tượng và tiêu đề ở phần đầu phía trên trang hay không. true: hiển thị / false: không hiển thị. Giá trị ban đầu là true |

### Danh sách hàm

#### getRouteUri
Lấy endpoint của trang riêng.  
Khi GET, POST, PUT, v.v. trong trang riêng, hãy dùng hàm này để lấy phần URI.

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| $endpoint | string | URL endpoint cần thêm. Giá trị ban đầu là null |

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| string | Endpoint của trang riêng |

---



## PluginPublicBase
Lớp trừu tượng của plugin (script, style). Khi phát triển plugin script hoặc plugin style, hãy kế thừa lớp này.  
Chi tiết vui lòng xem [Plugin (script)](/vi/plugin_quickstart_script) hoặc [Plugin (style)](/vi/plugin_quickstart_style).

- namespace Exceedone\Exment\Services\Plugin

##### Thuộc tính
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| plugin | Plugin | Instance Eloquent của plugin |

### Danh sách hàm

#### css
Hàm lấy đường dẫn của các tệp CSS.  

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| skipPath | bool | Đặt true nếu tệp css nằm ngay dưới thư mục public. (Giá trị ban đầu là false) |


##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| array | Mảng đường dẫn của các tệp CSS |

---

#### js
Hàm lấy đường dẫn của các tệp js.  

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| skipPath | bool | Đặt true nếu tệp js nằm ngay dưới thư mục public. (Giá trị ban đầu là false) |


##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| array | Mảng đường dẫn của các tệp js |


---

#### getCssJsUrl
Hàm lấy URL của tệp trong thư mục public. Phiên bản của plugin (`?ver=phiên bản`) được thêm vào cuối URL.

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| fileName | string | Đường dẫn của tệp tính từ thư mục public |
| asPublicForm | bool | true khi là URL dùng ở màn hình biểu mẫu công khai. (Giá trị ban đầu là false) |

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| string,null | URL của tệp. null khi asPublicForm là true nhưng màn hình không phải biểu mẫu công khai |


---



## PluginSettingBase
Lớp trừu tượng để định nghĩa cài đặt riêng của plugin trong plugin có nhiều loại.  
Hãy tạo lớp kế thừa lớp này trong `PluginSetting.php`, đặt `useCustomOption` là true và định nghĩa `setCustomOptionForm`.  
Không dùng với plugin chỉ có một loại (định nghĩa trong lớp của loại đó).

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### Thuộc tính
Không có

---



## PluginTriggerBase
Lớp của plugin (trigger). Kế thừa lớp này cho plugin chạy cả bằng nút và theo sự kiện.  
Trong `event_triggers` của config.json, có thể viết lẫn giá trị của nút và của sự kiện.

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginEventTrait
- trait Exceedone\Exment\Services\Plugin\PluginButtonTrait

##### Thuộc tính
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| custom_table | CustomTable | Instance của bảng tùy chỉnh |
| custom_value | CustomValue | Instance Eloquent của dữ liệu tùy chỉnh |
| isCreate | bool | Có phải dữ liệu tạo mới hay không |
| workflow_action | WorkflowAction | Hành động quy trình làm việc đã chạy (chỉ với sự kiện quy trình làm việc) |
| notify | Notify | Thông báo đã chạy (chỉ với sự kiện thông báo) |

### Danh sách hàm

#### execute
Hãy viết trong hàm này xử lý muốn chạy khi nút được bấm hoặc khi sự kiện xảy ra.

##### Tham số
Không có

##### Giá trị trả về
Không có

---



## PluginValidatorBase
Lớp trừu tượng của plugin (kiểm tra hợp lệ). Khi phát triển plugin kiểm tra hợp lệ, hãy kế thừa lớp này.  
Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart_validate).

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase

##### Thuộc tính
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| custom_table | CustomTable | Instance của bảng tùy chỉnh |
| original_value | CustomValue | Instance của dữ liệu tùy chỉnh trước khi thay đổi |
| input_value | array | Mảng kết hợp chứa các giá trị nhập trên màn hình (khóa: tên cột, giá trị: giá trị nhập) |
| called_type | ValidateCalledType | Loại nơi gọi<br>(form: biểu mẫu, import: nhập, api: API) |
| messages | array | (protected) Chứa các thông báo lỗi<br>(khóa: tên cột, giá trị: thông báo lỗi ※ là mảng nếu có nhiều thông báo). "value." được tự động thêm vào đầu mỗi khóa |


### Danh sách hàm

#### validate
Chạy kiểm tra hợp lệ. Hãy viết xử lý muốn chạy trong hàm này.

##### Tham số
Không có

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| boolean | Kết quả kiểm tra hợp lệ (true: bình thường, false: có lỗi). Khi là false, các thông báo lỗi trong messages được hiển thị |

#### validateDestroy
Chạy kiểm tra hợp lệ trước khi xóa dữ liệu tùy chỉnh. Hãy viết xử lý muốn chạy trong hàm này.

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| $model | CustomValue | Instance của dữ liệu tùy chỉnh sẽ bị xóa  |

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| array,false,null | Kết quả kiểm tra hợp lệ và thông báo (khi `status` là false thì không xóa). Trả về false thì dừng việc xóa với thông báo lỗi cố định. Không trả về gì thì việc xóa được tiếp tục |

~~~ php
        [
            'status'  => false,
            'message' =>  'Không thể xóa dữ liệu có độ quan trọng cao.',
        ]
~~~


---





## PluginViewBase
Lớp trừu tượng của plugin (chế độ xem). Khi phát triển plugin chế độ xem, hãy kế thừa lớp này.  
Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart_view).

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### Thuộc tính
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| custom_table | CustomTable | Instance của bảng tùy chỉnh |
| custom_view | CustomView | Instance của chế độ xem tùy chỉnh |
| useBox | bool | Có đặt danh sách trong khung (Box có tên chế độ xem và các nút) hay không. Khi là false, chỉ hiển thị nội dung của grid (không có nút). Giá trị ban đầu là true |
| useBoxButtons | array | Các nút hiển thị trên khung<br>(newButton: tạo mới, menuButton: menu, viewButton: chế độ xem). Giá trị ban đầu là cả ba |


### Danh sách hàm

#### grid
Hàm được gọi để xử lý hiển thị danh sách.  

##### Tham số
Không có

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| string,Renderable | Nội dung hiển thị trong grid |

---

#### setViewOptionForm
Định nghĩa cài đặt riêng của chế độ xem. Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart).  
Tham số không được truyền theo tham chiếu (`&`). Hãy viết `public function setViewOptionForm($form)`.

##### Tham số
| Tên | Kiểu | Mô tả |
| ---

#### setColumnFields, setFilterFields, setSortFields
Khi gọi trong setViewOptionForm, các hàm này thêm vào biểu mẫu các mục cài đặt "cột hiển thị", "lọc" và "sắp xếp" giống như chế độ xem thông thường.

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| &$form | \ExmentAdminCore\Admin\Form | Biểu mẫu cài đặt |

##### Giá trị trả về
Không có

---- | ---- | ---- |
| $form | \ExmentAdminCore\Admin\Form | Instance biểu mẫu của thư viện màn hình quản trị (exment-admin-core; với v6.x trở xuống là laravel-admin) |

##### Giá trị trả về
Không có

---






## PluginCrudBase
Lớp trừu tượng của plugin (trang CRUD). Khi phát triển plugin trang CRUD, hãy kế thừa lớp này.  
Chi tiết vui lòng xem [tại đây](/vi/plugin_quickstart_crud).

- namespace Exceedone\Exment\Services\Plugin
- trait Exceedone\Exment\Services\Plugin\PluginBase
- trait Exceedone\Exment\Services\Plugin\PluginPageTrait

##### Thuộc tính
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| title | string | Tiêu đề hiển thị ở các trang của plugin |
| description  | string | Mô tả hiển thị ở các trang của plugin |
| icon | string | Biểu tượng hiển thị ở các trang của plugin |


### Danh sách hàm (người phát triển cần tự viết)

#### getFieldDefinitions
Hàm trả về định nghĩa cột dưới dạng mảng kết hợp. Hãy viết định nghĩa của các mục hiển thị ở từng trang.

##### Tham số
Không có

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| array | Trả về định nghĩa của các mục ở từng trang dưới dạng mảng kết hợp |

##### Giá trị trả về - định nghĩa của mảng kết hợp
| Kiểu | Mô tả |
| ---- | ---- |
| key | Tên mục, dùng khi lấy dữ liệu và làm name của các phần tử HTML. Hãy nhập bằng chữ và số |
| label | Chữ dùng làm tên mục ở màn hình danh sách, v.v. |
| primary | Đặt true cho mục khóa. Hãy đặt cho đúng một mục |
| grid | Đặt cho mục hiển thị ở màn hình danh sách. Hãy ghi số nguyên theo thứ tự hiển thị |
| show | Đặt cho mục hiển thị ở màn hình chi tiết. Hãy ghi số nguyên theo thứ tự hiển thị |
| create | Đặt cho mục hiển thị ở màn hình tạo mới. Hãy ghi số nguyên theo thứ tự hiển thị |
| edit | Đặt cho mục hiển thị ở màn hình chỉnh sửa. Hãy ghi số nguyên theo thứ tự hiển thị |


##### Ví dụ cài đặt

``` php
/**
     * Get fields definitions
     *
     * @return array|Collection
     */
    public function getFieldDefinitions()
    {
        return [
            ['key' => 'ID', 'label' => 'ID', 'primary' => true, 'grid' => 1, 'show' => 1, 'edit' => 1],
            ['key' => 'Name', 'label' => 'Tên thành phố', 'grid' => 2,'show' => 2, 'create' => 1, 'edit' => 2],
            ['key' => 'CountryCode', 'label' => 'Mã quốc gia', 'grid' => 3, 'show' => 3, 'create' => 2,'edit' => 3],
            ['key' => 'Population', 'label' => 'Dân số', 'show' => 5, 'create' => 4,'edit' => 5],
        ];
    }
```

#### getPaginate
Hàm lấy danh sách dữ liệu theo dạng phân trang.  
Hãy trả về dữ liệu đã lấy theo dạng LengthAwarePaginator.  
Mỗi phần tử của danh sách phải là mảng kết hợp, và các khóa của mảng kết hợp này phải giống với các khóa đã đặt trong getFieldDefinitions.  
※ Khi tìm kiếm trên màn hình, giá trị sẽ được đặt vào tham số $options

##### Tham số
| Tên | Kiểu | Mô tả |
| ---- | ---- | ---- |
| $options | array | Các giá trị tùy chọn khi được gọi từ màn hình danh sách |

##### Giá trị trả về
| Kiểu | Mô tả |
| ---- | ---- |
| LengthAwarePaginator | Danh sách dữ liệu đã lấy |

##### Ví dụ cài đặt
Vui lòng xem [Tài liệu tham khảo plugin (trang CRUD)](/vi/plugin_reference_crud).
