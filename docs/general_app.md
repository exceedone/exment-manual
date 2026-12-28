# General affairs pack and General affairs outlook
The general affairs pack is a set of tables to manage the booking of rooms and equipment, and the deadlines such as the renewal of licenses and insurance and the filings to public offices. On the "General affairs outlook" page you see today's bookings and the filings due soon on one page.

Note: This feature can be used in Exment v8.0.0 and later. Both are off at first. In "[Feature management](/feature)", set "General affairs" (the pack) and "General affairs outlook" (the page) to "Use".

## General affairs pack
When "General affairs" is set to "Use" in Feature management, the following are added. When it is set back to not used, the tables and the data are not deleted.

| Item | Contents |
|---|---|
| Rooms & equipment | Meeting rooms, company cars and equipment that can be booked. Kind, place, capacity, and whether it can be booked |
| Bookings | Room or equipment, purpose, start and end date and time, the person who booked |
| Filings & renewals | Renewal of licenses, renewal of insurance, filings to public offices, inspections, renewal of contracts and so on. Submit to, due date, status, owner, documents |
| Inspection schedule | Inspections of facilities, equipment, vehicles and so on. Target, owner, cycle (monthly, every 3 months, every 6 months, yearly, once), next inspection date, last inspection date, vendor. Shared with the owner |
| Menu | "General affairs" |
| Notifications | 30 days before the due date of a filing or renewal, to the owner and the person who made it. 7 days before the date of an inspection, to the owner |
| Role groups | "General affairs": sees, makes and edits everything. "Staff": sees the rooms and equipment and all the bookings, makes bookings and edits their own bookings. Sees only the inspections they are the owner of. Does not see the filings and renewals |

## General affairs outlook
Press [General affairs outlook] on the list page of the bookings, the filings and renewals, or the rooms and equipment (the URL is `/general_board`).

![The General affairs outlook page](ja/img/general_app/general_app1.png)

| Panel | Contents |
|---|---|
| Counts | Today's bookings, in use now (with the number of the rooms and equipment that can be booked), filings and renewals due within 30 days, filings and renewals past due |
| Filings and renewals | Among those not submitted or done, the ones due within 60 days and the ones past due (in red) |
| Inspections | The ones whose next inspection date is within 60 days and the ones past it (in red). The target, the cycle, the owner and the vendor are shown too |
| Bookings | The bookings from today to 7 days ahead, in order of time. Those in use now are marked |

- Only the data that the viewer may read is shown. A person in "Staff" sees the bookings and the inspections they are the owner of; the panel of the filings and renewals is not shown.
