# BYO AI security
Where the data goes with BYO AI (your own AI, as it is, in Exment), what Exment keeps, and what the system administrators decide.  
Read this page before you start to use the features of AI, and make the "Recommended settings" below.

*Exment v8.0.0 or later.  
*Every feature of AI (BYO AI: AI agents, AI-OCR, the chatbot, MCP) is off at first. Nothing is sent to an AI until a system administrator turns it on in [Feature management](/feature).

## Where the data goes
The data sent to an AI goes to an AI service outside Exment. Where it goes depends on how the AI is connected and on the provider.

| Connection | Where the data goes |
| --- | --- |
| Your own AI app connected through MCP | The AI app the person uses (Claude, ChatGPT, Copilot...) and the service of its contract |
| Called by the server (AI agents "automatic on the server", AI-OCR, the chatbot) | The API of the provider chosen as "AI provider" in "The AI to connect (BYO AI)" on [BYO AI: guard] (or its base URL when it is changed) |

By provider, when the server calls the AI. The providers may change their rules on training and retention. <span class="red bold">Check your contract and their terms yourself before you use them.</span>

| Provider | Where | Used for training? |
| --- | --- | --- |
| Anthropic (Claude) | The Anthropic API | What is sent to the API is not used for training by default |
| OpenAI-compatible (OpenAI) | The OpenAI API | What is sent to the API is not used for training by default |
| OpenAI-compatible (Azure OpenAI) | Your Azure resource | Not used for training or to improve the service (Microsoft's policy) |
| Gemini | The Google Gemini API | Not used for training with a paid API key. <span class="red bold">With the free tier, the input may be used for training and to improve the service.</span> Use a paid key only |
| OpenAI-compatible (a local LLM: Ollama, vLLM, LM Studio...) | The server of the URL set | On a server of your own, the data does not leave your network |

- "The AI to connect (BYO AI)" on [BYO AI: guard] shows, for each provider, whether the data is used for training, a link to the policy of the provider and the date it was checked (2026-12-14). Azure OpenAI gets the note of Azure when the base URL is one of Azure.
- With a URL of your network (localhost, a private address) it says "The data does not leave your network." With a URL that is neither a provider nor your network (a proxy, a compatible service of another company...) it says "Check the rules of this address (training, keeping) yourself."
- A key of Gemini is saved only with "This is a paid API key" set to YES.
- Each provider may keep what was sent for some time to watch for abuse. How long depends on their terms.

## What is sent
| Feature | Sent | Never sent |
| --- | --- | --- |
| AI agents ([BYO AI: AI agents](/byo_ai)) | The row of the work and the data of the tables it may read (limited and masked as below). When "Reads the text of attachments" is YES, also the text of the files of the row (masked the same way) | The columns "Not given to AI", the tables "Hidden from AI", the encrypted columns |
| MCP ([MCP server](/mcp)) | The data of the tables the AI reads (limited and masked the same way) | The columns "Not given to AI", the tables "Hidden from AI". The encrypted columns are masked |
| AI-OCR | The image or the PDF of the document (as it is), the names of the columns read and their choices (masked) | The name of the file, the columns "Not given to AI", the encrypted columns. Not on a table "Hidden from AI" |
| The chatbot | The question and the last 10 turns of the conversation (masked) | No data of Exment (no table, row or file) |

### Images and PDFs are not masked
<span class="red bold">AI-OCR sends the image or the PDF of the document as it is. The text in an image or a PDF cannot be masked.</span> Only the text sent with it (the names of the columns and the choices) is masked.

- So a person who uses AI-OCR for the first time is asked to agree that the image is sent as it is. Nothing is sent before they click OK. The answer is kept for the person (when, and the provider of then); they are not asked again.
- Do not read documents showing what must not go to an AI: personal number cards, credit cards, medical certificates...

## Protect (system administrators)
### Columns "Not given to AI" and tables "Hidden from AI"
| Setting | Where | Applies to |
| --- | --- | --- |
| "Not given to AI (BYO AI)" of a column | The detailed settings of the column | The answers of MCP (get_data, search_data, views), the data given to the AI agents, the label of a row, the search by words, the fields AI-OCR reads (not filled even when the AI answers them) |
| "Hidden from AI (BYO AI)" of a table | The settings of the table | The whole table: MCP answers as for a table that is not there, the AI agents do not work on its rows, AI-OCR shows no button and refuses its URL |

- Set "Not given to AI" on the columns of personal numbers, salaries, health records, bank accounts, evaluations. Set "Hidden from AI" on the tables of employees and HR.
- The encrypted columns ([Encrypted columns](/column_encrypted)) are never given to the AI agents or AI-OCR, with or without this setting.

### Masking
Set on [BYO AI: masking] (URL `/ai_masking`). <span class="red bold">On by default.</span> It applies to the AI agents, MCP, AI-OCR and the chatbot.

| Form | Masked |
| --- | --- |
| Email address | `taro@example.com`... |
| Phone number | Numbers of Japan beginning with 0 (10 digits; 11 for mobile, IP and 0800) and +81. With hyphens, parentheses or full-width digits too |
| Personal number (My Number) | 12 digits whose last digit is a right check digit |
| Credit card number | 13 to 19 digits beginning with 3 to 6 that pass the Luhn check |
| Bank account | 7 digits near "口座", "普通", "当座", "貯蓄" and the like |
| API key or token | OpenAI, Stripe, AWS, GitHub, JWT and others |
| Private key | `-----BEGIN ... PRIVATE KEY-----` |
| Password or secret | The value after "password:", a password in a URL, a long random string |
| IP address | IP addresses |
| Date of birth | The date after "date of birth" or "生年月日" |
| Number of a license, passport or insurance card | The number after its label |
| Address | From the street number on, with its postal code (the prefecture and the city stay) |

- Each form can be turned off. You can add these three for your company:
  - **Words to mask**: names of people, companies, projects and so on. One a line, 2 to 100 characters, up to 200. A word is masked wherever it is written (upper and lower case letters are not told apart).
  - **Labels to mask**: one a line, up to 40 characters, up to 30. The value written as "label: value" or "label is value" is masked (for example "Customer ID").
  - **More forms**: "name: regular expression", up to 30.
- <span class="red bold">Names of people and companies, diseases and other text without a form are not masked as they are.</span> Write the words you know in "Words to mask", and set "Not given to AI" on the columns that hold such values. Phone numbers of other countries are not masked either: add them to "More forms" if needed.
- The other way round, a number of 10 digits beginning with 0 that is not a phone number may be masked.
- How many were masked (by form only) is kept in the records; never the values.

### The AI to connect (keys and URLs)
On [BYO AI: guard] (URL `/ai_guard`), "The AI to connect (BYO AI)" sets the AI provider (Anthropic (Claude), OpenAI-compatible, Gemini (Google)) and, for each, its API key, base URL and models. Only the system administrators can use this page.

- The API key is kept encrypted and <span class="red bold">never shown again</span>. It is saved only when entered (empty: kept as it is). [Remove the saved key] removes it.
- What is used, in this order: what was saved on this page → the server settings (`.env`) → the default. The page says which one is used (never the value of a key).
- Changes are kept in the operation log, without the values of the keys.
- The key and the data are sent to the base URL, so it is checked:
  - `http://` or `https://` only; no user name, nothing after `?`.
  - Never the metadata of the clouds (`169.254.169.254`, `metadata.google.internal`...) nor link-local addresses.
  - `http://` only inside your network (localhost, private addresses); `https://` elsewhere.
  - The addresses of the host are checked when saved and before each call. Redirects are not followed.
  - On a server shared by many sites (a SaaS...), set `EXMENT_AI_ALLOW_PRIVATE_BASE_URL=false` in `.env` to refuse the private addresses too.

### The AI allowed
On [BYO AI: guard] (URL `/ai_guard`), choose the providers and models the server may call. AI-OCR and the chatbot can only use the models allowed there, and stop when they are no longer allowed.  
[Stop all of BYO AI] on the page "BYO AI: AI agents" stops the AI agents, MCP, AI-OCR and the chatbot at once.

### Who may use it
Who may use each feature is decided in [Feature management](/feature).

- Off at first. When turned on, every user of the site may use it.
- Choose role groups to limit it to their users. With no group chosen, only the system administrators may.
- Decided for "BYO AI: AI-OCR", "BYO AI: Chatbot" and "Connect from AI (MCP)". The table "Who may use the features of AI" on [BYO AI: guard] shows the current settings.
- The AI agents work as the system administrators set them and as the workflows say ([BYO AI: AI agents](/byo_ai)).

### Limits of use (cost)
"Limits of use (cost)" on [BYO AI: guard] limits what the server pays for AI (the AI agents, AI-OCR and the chatbot together). The month is counted in the time zone of the site. The AI a person connects through MCP is not counted.

| Limit | Meaning |
| --- | --- |
| Monthly limit of the site (USD) | Empty: `.env` (`EXMENT_AI_AGENT_MONTHLY_COST_LIMIT`), else the default **30 USD**. 0: no limit |
| Monthly limit per person (USD) | For each person who asked. 0: no limit |
| Limit of one request (USD), limit of one answer (tokens) | Empty: the value of `.env` |
| Monthly limits of requests and tokens of the site and per person | 0: no limit. Models without a price (a local LLM...) are counted too |

- At **80%** of the nearest limit, the system administrators are told by the bell and a mail (once a month). At **100%** too, and new requests to AI are refused (requests already running finish).
- A new site has a limit of 30 USD a month without setting anything. A site that used the AI agents on the server before keeps no limit after the update (the page suggests one).
- A model without a price (a local LLM...) counts as 0 USD. Enter its price in "Prices of models without a price (USD per million tokens)" to count its cost from then on. The limits of requests and tokens apply without a price.
- <span class="red bold">With OpenAI-compatible or Gemini, enter the prices of the models.</span> Only the Anthropic (Claude) models come with a price. An OpenAI-compatible or Gemini model counts as 0 USD until its price is entered, so the monthly limits in USD (the default 30 USD too) and "Limit of one request (USD)" do not stop it. Enter the prices in "Prices of models without a price" (0 for a free model), or set a limit of requests or tokens. While a model without a price is set to be used, the page [BYO AI: guard] shows a notice.
- "Use of AI this month" on the page shows the requests, tokens and cost in total and by feature, person and model.
- The cost is what Exment counts, not the bill. Check the bill on the page of the AI company. <span class="red bold">Set a spending limit on the side of the AI service too</span> (the budgets and limits of the Anthropic Console, OpenAI, Google Cloud, Azure).
- There is also a daily limit of the data given to AI ("Daily limits" in [BYO AI: AI agents](/byo_ai)).

## What Exment keeps
| What | Kept | Never kept |
| --- | --- | --- |
| The records of the AI calls | Who, when, which feature, table, provider, model, tokens, cost, size sent, how many masked, state, reason of a failure | What was sent, the answers, the files |
| The answers of AI-OCR | The values read, encrypted, until the person who asked takes them; then removed. Answers not taken in time (10 minutes) are removed too | The document, the name of the file |
| The conversation of the chatbot | Only in that tab of the browser, per user. Not on the server | The questions and answers (the server keeps only the record above) |
| The works of the AI agents | As "Records" in [BYO AI: AI agents](/byo_ai) | The full text sent and answered (kept encrypted only with `EXMENT_AI_AGENT_KEEP_FULL_TEXT=true`) |
| The data given to AI | The counts by day (400 days) | The data itself |
| The consent to AI-OCR | Per person: when they clicked OK, and the provider of then | |

### The chatbot on a shared PC
- The conversation is kept only in that tab of the browser, per user. When another person logs in, the conversation of the person before is removed from the tab.
- It is removed from the tab at the logout too, and when the session is over and the login page is shown.
- <span class="red bold">On a shared PC, log out and close the tab (the browser) when you are done.</span>

### See the records of the AI calls
Open [See the records of the AI calls] on [BYO AI: data given to AI] (URL `/ai_usage`), or the link under "What the features of AI sent" on [BYO AI: guard] (URL `/ai_usage/records`).

- Each call of AI-OCR, the chatbot and the AI agents, newest first.
- Filter by days (the last 30 by default), feature, user and state.
- [CSV] downloads the records of the filters (10,000 at most), with the labels of the columns of the page as the header. A value starting with =, +, -, @ gets a ' before it, so that a spreadsheet does not read it as a formula.
- For the system administrators and the people with the permissions "BYO AI: manage the AI agents" or "Audit".

## Recommended settings
1. Turn on only the features you use, and limit who may use them with role groups.
2. On [BYO AI: guard], choose the AI and limit the models (only contracts whose data is not used for training). Gemini with a paid key only. Only base URLs you trust. On a SaaS, `EXMENT_AI_ALLOW_PRIVATE_BASE_URL=false`.
3. Set "Not given to AI" on the columns of personal or confidential data, and "Hidden from AI" on the tables of HR and such.
4. Keep the masking on, and add the words, the labels and the forms of your company.
5. Set "Limits of use (cost)" for your company (30 USD a month by default), and a spending limit on the side of the AI service too. Enter the prices of the OpenAI-compatible and Gemini models. For a local LLM, set a limit of requests or tokens.
6. Tell the people who use AI-OCR not to read documents showing what must not go to an AI.
7. Check "Records of the AI calls" and "Data given to AI" from time to time.

## Related
- [BYO AI: AI agents](/byo_ai)
- [MCP server (use from AI)](/mcp)
- [Feature management](/feature)
- [Encrypted columns](/column_encrypted)
