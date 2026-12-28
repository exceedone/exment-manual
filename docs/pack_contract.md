# Contract management pack
> **This pack is not released yet.** It cannot be used with the current Exment 7.3.

A pack to manage the contracts of a company (contracts with business partners, leases, maintenance, software licenses and so on) and their revisions and memorandums. Set "Contracts" to "Use" in "Settings: System" ("Admin Setting" on sites used since older versions) → "Feature Management" to add it. For how to add, update and undo it, see [Packs](/pack).

## What it adds
| Table | Contents |
| --- | --- |
| Contracts (legal_contract) | Contract number, subject, other party, type, start date, end date, auto renewal, cancel notice deadline (how many days before the end), amount, person in charge, department in charge, status, contract document, notes |
| Contract revisions and memorandums (legal_contract_revision) | Type, date, contents, document |

Views: list, contracts ending soon (90 days), kanban by status.

Notices:
- That the end date of a contract is near is told 90 days and 30 days before.
- The approval of a contract (request, check, decision, sending back) is told.

## Good for
- Companies whose contracts are spread over paper, shared folders and mail, and which do not know which one ends when.
- Companies that do not want to miss the cancel notice deadline of contracts with auto renewal.

## Flow of the work
<figure class="dg" data-dg="pack_contract" role="group" aria-label="Flow of the work">
<div class="dg-group c-blue"><div class="dg-title"><i class="dg-i i-file"></i>Contract</div><div class="dg-row">
<div class="dg-node c-blue sm main"><i class="dg-i i-pencil"></i><div class="dg-t"><b>Register it</b><small>(end date, PDF)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-shield"></i><div class="dg-t"><b>Approval</b><small>(request → check → decide)</small></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-bell"></i><div class="dg-t"><b>Notices 90 and 30 days before</b></div></div>
<div class="dg-arrow" aria-hidden="true"></div>
<div class="dg-node c-blue sm"><i class="dg-i i-flag"></i><div class="dg-t"><b>Keep it or end it</b></div></div>
</div></div>
<div class="dg-foot box">Revisions and memorandums are added to "Contract revisions and memorandums"</div>
<figcaption>Flow of the work</figcaption>
</figure>

## First settings
1. Put the users in the role group of the pack.
2. Change the choices of the contract type and status to fit your company.
3. If you have a list of contracts now, [import](/data_import_export) it into the contracts table. Attach the contract PDFs to each contract later.

## Outlook page and business apps

![Contract deadlines and totals](ja/img/pack/contract_board.png)
- **Contract deadlines and totals** (Exment itself, the same name in Feature Management): on one page, the contracts in effect now, the contracts ending soon, the contracts whose cancel notice deadline is near, and their amounts. It counts only the rows the person can see.
- **[General affairs](/plugin_ga)** (official plugin): shows the contract deadlines on its home, with inspections and asset maintenance.

## FAQ
| Problem | Where to look |
| --- | --- |
| The deadline notice does not come | Is the [task schedule](/additional_task_schedule) running? Is the end date entered? |
| You may forget to cancel a contract with auto renewal | Enter "Cancel notice deadline (how many days before the end)", and it is shown on the outlook page among those with a near deadline |

## Related
- [Packs](/pack)
- [Official plugins and packs](/plugin_official)
