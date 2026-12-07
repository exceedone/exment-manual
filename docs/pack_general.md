# General affairs pack
A pack to manage bookings of meeting rooms, company cars and equipment, the deadlines of filings and renewals, and the inspection schedules of buildings and facilities (Exment 7.4). Set "General affairs" to "Use" in "Admin Setting" → "Feature Management" to add it. For how to add, update and undo it, see [Packs](/pack).

## What it adds
| Table | Contents |
| --- | --- |
| Facilities and equipment (general_resource) | Name, type, location, capacity, quantity, bookable, memo |
| Bookings (general_booking) | Facility or equipment, purpose, start, end, booked by, memo |
| Filings and renewals (general_filing) | Subject, type, submitted to, other party, deadline, status, person in charge, document, memo |
| Inspection schedules (general_inspection) | Subject, target (facility, equipment), person in charge, cycle, next inspection date, last inspection date, contractor, notes |

Notices:
- The deadline of a filing or renewal is told 30 days before.
- The inspection date is told 7 days before.

## Good for
- Companies that manage bookings of meeting rooms and company cars on paper or a whiteboard.
- Companies that do not want to miss deadlines that come a few times a year, such as filings to public offices, renewals of licenses and permits, and inspections of fire and electrical equipment, even when the person in charge changes.

## Flow of the work
```
General affairs: register facilities and equipment → Employees: book them (start, end)
General affairs: register filings and renewals (deadline, submitted to, document) → a notice 30 days before → after submitting, set the status to "Done"
General affairs: register inspection schedules (cycle, next inspection date) → a notice 7 days before → when done, write the last inspection date and the next date
```

## First settings
1. Put the general affairs people in the role group "General affairs" and the employees in "Staff". General affairs sees everything; employees see only bookings and what they are in charge of.
2. Register the facilities and equipment. For those that may not be booked, clear "Bookable".
3. Register the filings and renewals, and the inspection schedules.

## Outlook page and business apps

![General affairs outlook](ja/img/pack/general_board.png)
- **General affairs outlook** (Exment itself, the same name in Feature Management): on one page, the bookings of today and the next few days, the rooms and equipment in use now, the filings and renewals whose deadline is near or past, and the inspections that are near or past. Employees see only bookings; general affairs also sees the filings.
- **[General affairs](/plugin_ga)** (official plugin): shows the deadlines of contracts, inspections and asset maintenance on one home.

## FAQ
| Problem | Where to look |
| --- | --- |
| The deadline notice does not come | Is the [task schedule](/additional_task_schedule) running? Are the deadline and the next inspection date entered? |
| Employees cannot see the filings | Employees see only what they are in charge of. Put the people who should see everything in "General affairs" |

## Related
- [Packs](/pack)
- [General affairs (official plugin)](/plugin_ga)
