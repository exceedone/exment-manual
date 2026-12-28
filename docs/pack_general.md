# General affairs pack
> **This pack is not released yet.** It cannot be used with the current Exment 7.3.

A pack to manage bookings of meeting rooms, company cars and equipment, the deadlines of filings and renewals, and the inspection schedules of buildings and facilities. Set "General affairs" to "Use" in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management" to add it. For how to add, update and undo it, see [Packs](/pack).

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
<figure class="dg" data-dg="pack_general" role="group" aria-label="Flow of the work">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-calendar"></i>Booking</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-org"></i><div class="dg-t"><b>GA: register facilities, items</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-user"></i><div class="dg-t"><b>Staff: book them</b><small>(start, end)</small></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-teal"><div class="dg-title"><i class="dg-i i-file"></i>Filings</div><div class="dg-row">
<div class="dg-node c-teal sm"><i class="dg-i i-pencil"></i><div class="dg-t"><b>Register the deadline, office</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>A notice 30 days before</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-teal sm"><i class="dg-i i-check"></i><div class="dg-t"><b>When submitted, set "Done"</b></div></div>
</div></div>
<div class="dg-arrow down" aria-hidden="true"></div>
<div class="dg-group c-green"><div class="dg-title"><i class="dg-i i-search"></i>Inspections</div><div class="dg-row">
<div class="dg-node c-green sm"><i class="dg-i i-clock"></i><div class="dg-t"><b>Register the cycle, next date</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>A notice 7 days before</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-green sm"><i class="dg-i i-calendar"></i><div class="dg-t"><b>When done, write the next date</b></div></div>
</div></div>
<figcaption>Flow of the work</figcaption>
</figure>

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
