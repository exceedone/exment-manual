# Phones and tablets
Make Exment easier to use on phones and tablets. When the screen is narrower than 768px, the data lists become cards, and buttons and fields become big enough for a finger. The left menu opens over the page.  
This page is for system administrators who turn this feature on, and for people who use Exment on a phone or tablet.

Note: This feature is available in Exment v7.3.1 or later.  
Note: It is off at first. A system administrator turns on "Phones and tablets" in "Settings: System" > "[Feature Management](/feature)".  
Note: It works only when the [Screen design](/system_setting?id=screen-design) is "Modern". With "Classic", nothing changes even when it is on.

## Turn it on (system administrators)
1. Sign in as a system administrator.
2. Open "Settings: System" > "[Feature Management](/feature)".
3. Under "Features of Exment", turn on "Use" for "Phones and tablets".
4. In "Who may use it", choose "All users" or "Users of the chosen role groups".
5. Press [Save] at the bottom of the page.
6. Reload the page on the phone or tablet.

- Set the screen design to "Modern" in "Screen design" of the [System settings](/system_setting?id=screen-design) (it is "Modern" at first). If the server setting (`EXMENT_UI_DESIGN` in `.env`) sets it, the server setting comes first ([Config list](/config?id=screen-design)).
- People who are not among those who may use it see the same screens as before.
- This is not the "phone app (/app)" of Studio. This feature fits the usual screens of Exment to a phone ([Studio](/studio?id=phone-app-exment-app)).

!["Phones and tablets" in Feature Management (Japanese screen)](ja/img/mobile/m01_feature_row_pc.png)

## Screen widths that change
The screens change only when the screen is **narrower than 768px**.

| Screen width | Screens |
|---|---|
| Up to 767px (phones, small tablets held upright) | The layout of this feature |
| 768px or more (most tablets, computers) | The same as before |

- When you turn a tablet sideways and the width becomes 768px or more, the usual screens come back.
- A tablet that is exactly 768px wide when held upright does not change.
- On a computer too, the screens change when the browser window is narrower than 768px.

## Data lists: cards
The data lists and the tables of the dashboard show one "card" for each row. You can read every value without scrolling sideways.

- The name of the column is shown to the left of each value. The names are taken from the table header.
- The check box and the row's buttons (show, edit, delete and so on) are on one line at the top of the card.
- Columns with no value are not shown in the card.
- A message row, such as "no data", is shown as it is, with a dashed frame.
- The list no longer scrolls on its own; the whole page scrolls.
- Tables of the dashboard that load later, and tables after you move to another page, also become cards.
- For columns you can edit in place, the pen button is always shown, big enough for a finger.

- The lists of the settings pages (tables, role groups, plugins, login settings and others) become cards in the same way.
- The menu that opens with a long press (right click) on a cell (filter, copy, delete and others) is shown at the bottom of the screen (some browsers, such as Safari on iPhone, do not open it with a long press).

![A data list as cards (Japanese screen)](ja/img/mobile/m02_list_cards_375.png)
![The dashboard with cards (Japanese screen)](ja/img/mobile/m03_dashboard_cards_375.png)

### The buttons of a list: behind "…"
The buttons at the top right of a list (export, views and so on) are put together behind one [...] button. Press [...] to show them. Press it again to hide them.

- The [New] button is not put away; it is always shown.
- The quick search field is always shown.

![The top of a list and [...] (Japanese screen)](ja/img/mobile/m04_list_tools_375.png)
![The top of a list and [...] (Japanese screen)](ja/img/mobile/m04b_list_more_open_375.png)

## Big enough for a finger
Buttons and fields become big enough for a finger (**44px** or more).

| Item | What changes |
|---|---|
| Buttons | 44px or more high and wide |
| The row's buttons (show, edit, delete and so on) | 44px or more, a little apart |
| Page numbers | 44px or more. They wrap to the next line when they do not fit |
| Buttons at the top right of a box | 44px or more |
| Check boxes | A little larger |
| Fields and select fields | 44px or more high, with 16px text |

- Because the text of fields is 16px, the phone does not zoom in when you tap a field.

## Forms: one column
Forms, such as adding and editing data, are in one column.

- The name of each item is shown above its field.
- The margins at the left and right are smaller, so the fields are wider.
- The buttons at the bottom of the form, such as [Save], stay at the bottom of the screen while you scroll.

Note: on older browsers (Safari 15.3 or earlier, Firefox 120 or earlier), [Save] and the other buttons do not stay at the bottom; they are shown at the end of the form. They work the same.

![A form in one column, [Save] at the bottom (Japanese screen)](ja/img/mobile/m05_edit_one_column_375.png)
![A form in one column, [Save] at the bottom (Japanese screen)](ja/img/mobile/m05c_edit_save_kept_375.png)

## The left menu
The left menu opens over the page. It no longer pushes the page aside.

1. Press the menu button in the header. The menu opens.
2. The area beside the menu becomes dark.
3. Tap the dark area to close the menu.

- Each line of the menu is 44px or more high.

![The left menu opened (Japanese screen)](ja/img/mobile/m06_menu_open_375.png)

## The top of the screen (header)
- The header is one line (about 56px high).
- The site logo is not shown in the header or in the opened menu.
- The search field fills the free space of the header.
- A long page title wraps.

![The header (Japanese screen)](ja/img/mobile/m07_header_375.png)

## Dashboard
- Table boxes are shown as cards (see "Data lists: cards" above).
- The height of a box fits what is in it. A box no longer scrolls on its own.
- A long box title wraps.

## What does not change
- Screens 768px wide or more.
- The "Classic" screen design.
- When "Phones and tablets" is off, and for people who are not among those who may use it.
- Data, settings and permissions. This feature changes only how the screens look.

## Tips
- A card shows every column of the view. For lists you often read on a phone, make a view with fewer columns ([Custom view](/view)).
- The names in a card come from the table header. Columns with short headers have short names in the card too.
- To be safe, first let only some role groups use it, and change it to "All users" when it works well.

## Common problems
| Problem | What to check |
|---|---|
| Nothing changes on a phone | Is "Phones and tablets" on? Is the person among those who may use it? Is the screen design "Modern"? Did you reload the page? |
| Nothing changes on a tablet | The screen is 768px wide or more. Screens 768px or wider do not change |
| The usual screens came back when I turned the tablet sideways | Sideways, the width becomes 768px or more |
| Some columns are not in the card | Columns with no value are not shown |
| No column name to the left of a value | The header of that column is empty |
| Buttons such as [Export] are missing | Press [...] at the top of the list |
| On a computer, the list suddenly became cards | The browser window is narrower than 768px. Make it wider |

## Related
- [Feature Management](/feature)
- [System settings (Screen design)](/system_setting?id=screen-design)
- [Config list](/config?id=screen-design)
- [List of data](/data_grid)
- [Data list tools](/data_grid_tools)
- [Data registration](/data_form)
- [Dashboard](/dashboard)
- [Custom view](/view)
- [Studio](/studio)
