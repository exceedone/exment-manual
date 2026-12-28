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
<svg class="flow" viewBox="0 0 760 252" role="img" aria-label="Flow of the work">
<title>GA: registerfacilities, items → Staff: book them(start, end) → Register thedeadline, office → A notice30 days before → When submitted,set &quot;Done&quot; → Register the cycle,next date → A notice7 days before → When done, writethe next date</title>
<defs><marker id="wf8" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">Booking</text>
<rect class="box main" x="160" y="22" width="150" height="50" rx="8"/>
<text x="235" y="38" style="font-size:13px">GA: register</text>
<text x="235" y="56" style="font-size:13px">facilities, items</text>
<rect class="box" x="340" y="22" width="150" height="50" rx="8"/>
<text x="415" y="38" style="font-size:13px">Staff: book them</text>
<text x="415" y="56" style="font-size:13px">(start, end)</text>
<path class="line" marker-end="url(#wf8)" d="M310 47H338"/>
<rect class="box group" x="6" y="92" width="748" height="66" rx="10"/>
<text class="left" x="18" y="125">Filings</text>
<rect class="box" x="160" y="100" width="150" height="50" rx="8"/>
<text x="235" y="116" style="font-size:13px">Register the</text>
<text x="235" y="134" style="font-size:13px">deadline, office</text>
<rect class="box" x="340" y="100" width="150" height="50" rx="8"/>
<text x="415" y="116" style="font-size:13px">A notice</text>
<text x="415" y="134" style="font-size:13px">30 days before</text>
<path class="line" marker-end="url(#wf8)" d="M310 125H338"/>
<rect class="box" x="520" y="100" width="150" height="50" rx="8"/>
<text x="595" y="116" style="font-size:13px">When submitted,</text>
<text x="595" y="134" style="font-size:13px">set &quot;Done&quot;</text>
<path class="line" marker-end="url(#wf8)" d="M490 125H518"/>
<rect class="box group" x="6" y="170" width="748" height="66" rx="10"/>
<text class="left" x="18" y="203">Inspections</text>
<rect class="box" x="160" y="178" width="150" height="50" rx="8"/>
<text x="235" y="194" style="font-size:13px">Register the cycle,</text>
<text x="235" y="212" style="font-size:13px">next date</text>
<rect class="box" x="340" y="178" width="150" height="50" rx="8"/>
<text x="415" y="194" style="font-size:13px">A notice</text>
<text x="415" y="212" style="font-size:13px">7 days before</text>
<path class="line" marker-end="url(#wf8)" d="M310 203H338"/>
<rect class="box" x="520" y="178" width="150" height="50" rx="8"/>
<text x="595" y="194" style="font-size:13px">When done, write</text>
<text x="595" y="212" style="font-size:13px">the next date</text>
<path class="line" marker-end="url(#wf8)" d="M490 203H518"/>
<path class="line" marker-end="url(#wf8)" d="M415 72V86H235V98"/>
<path class="line" marker-end="url(#wf8)" d="M595 150V164H235V176"/>
</svg>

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
