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
<svg class="flow" viewBox="0 0 760 122" role="img" aria-label="Flow of the work">
<title>Register it(end date, PDF) → Approval (request→ check → decide) → Notices 90 and30 days before → Keep itor end it</title>
<defs><marker id="wf7" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box group" x="6" y="14" width="748" height="66" rx="10"/>
<text class="left" x="18" y="47">Contract</text>
<rect class="box main" x="160" y="22" width="125" height="50" rx="8"/>
<text x="222" y="38" style="font-size:13px">Register it</text>
<text x="222" y="56" style="font-size:13px">(end date, PDF)</text>
<rect class="box" x="315" y="22" width="125" height="50" rx="8"/>
<text x="378" y="38" style="font-size:13px">Approval (request</text>
<text x="378" y="56" style="font-size:13px">→ check → decide)</text>
<path class="line" marker-end="url(#wf7)" d="M285 47H313"/>
<rect class="box" x="470" y="22" width="125" height="50" rx="8"/>
<text x="532" y="38" style="font-size:13px">Notices 90 and</text>
<text x="532" y="56" style="font-size:13px">30 days before</text>
<path class="line" marker-end="url(#wf7)" d="M440 47H468"/>
<rect class="box" x="625" y="22" width="125" height="50" rx="8"/>
<text x="688" y="38" style="font-size:13px">Keep it</text>
<text x="688" y="56" style="font-size:13px">or end it</text>
<path class="line" marker-end="url(#wf7)" d="M595 47H623"/>
<text class="sub" x="380" y="108">Revisions and memorandums are added to &quot;Contract revisions and memorandums&quot;</text>
</svg>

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
