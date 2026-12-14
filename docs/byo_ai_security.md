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
| Called by the server (AI workers "automatic on the server", AI-OCR, the chatbot) | The API of the provider chosen on "BYO AI: guard" |

By provider, when the server calls the AI. The providers may change their rules on training and retention. <span class="red bold">Check your contract and their terms yourself before you use them.</span>

| Provider | Where | Used for training? |
| --- | --- | --- |
| Anthropic (Claude) | The Anthropic API | What is sent to the API is not used for training by default |
| OpenAI-compatible (OpenAI) | The OpenAI API | What is sent to the API is not used for training by default |
| OpenAI-compatible (Azure OpenAI) | Your Azure resource | Not used for training or to improve the service (Microsoft's policy) |
| Gemini | The Google Gemini API | Not used for training with a paid API key. <span class="red bold">With the free tier, the input may be used for training and to improve the service.</span> Use a paid key only |
| OpenAI-compatible (a local LLM: Ollama, vLLM, LM Studio...) | The server of the URL set | On a server of your own, the data does not leave your network |

- Each provider may keep what was sent for some time to watch for abuse. How long depends on their terms.
- Changing the URL of OpenAI-compatible changes where the data goes. Set only the URL of a server you trust.

## What is sent
| Feature | Sent | Never sent |
| --- | --- | --- |
| AI workers ([BYO AI: AI agents](/byo_ai)) | The row of the work and the data of the tables it may read (limited and masked as below) | The columns "Not given to AI", the tables "Hidden from AI", the encrypted columns |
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
| "Not given to AI (BYO AI)" of a column | The detailed settings of the column | The answers of MCP (get_data, search_data, views), the data given to the AI workers, the label of a row, the search by words, the fields AI-OCR reads (not filled even when the AI answers them) |
| "Hidden from AI (BYO AI)" of a table | The settings of the table | The whole table: MCP answers as for a table that is not there, the AI workers do not work on its rows, AI-OCR shows no button and refuses its URL |

- Set "Not given to AI" on the columns of personal numbers, salaries, health records, bank accounts, evaluations. Set "Hidden from AI" on the tables of employees and HR.
- The encrypted columns ([Encrypted columns](/column_encrypted)) are never given to the AI workers or AI-OCR, with or without this setting.

### Masking
Set on [BYO AI: masking] (URL `/ai_masking`). <span class="red bold">On by default.</span> It applies to the AI workers, MCP, AI-OCR and the chatbot.

| Form | Masked |
| --- | --- |
| Email address | `taro@example.com`... |
| Phone number | Numbers of Japan beginning with 0 (10 digits; 11 for mobile, IP and 0800) and +81. With hyphens, parentheses or full-width digits too |
| Personal number (My Number) | 12 digits whose last digit is a right check digit |
| Credit card number | 13 to 19 digits beginning with 3 to 6 that pass the Luhn check |
| Bank account | 7 digits right after "口座", "普通", "当座" or "貯蓄" |

- Each form can be turned off, and forms can be added as regular expressions.
- The masking finds forms. <span class="red bold">Names, addresses, diseases and other text without a form are not masked.</span> Set "Not given to AI" on such columns. Phone numbers of other countries are not masked either: add a regular expression if needed.
- The other way round, a number of 10 digits beginning with 0 that is not a phone number may be masked.
- How many were masked (by form only) is kept in the records; never the values.

### The AI allowed
On [BYO AI: guard] (URL `/ai_guard`), choose the providers and models the server may call. AI-OCR and the chatbot can only use the models allowed there, and stop when they are no longer allowed.  
[Stop all of BYO AI] on the page "BYO AI: AI workers" stops the AI workers, MCP, AI-OCR and the chatbot at once.

### Who may use it
Who may use each feature is decided in [Feature management](/feature).

- Off at first. When turned on, every user of the site may use it.
- Choose role groups to limit it to their users. With no group chosen, only the system administrators may.
- Decided for "BYO AI: AI-OCR", "BYO AI: Chatbot" and "Connect from AI (MCP)". The table "Who may use the features of AI" on [BYO AI: guard] shows the current settings.
- The AI workers work as the system administrators set them and as the workflows say ([BYO AI: AI agents](/byo_ai)).

### Cost limits
- Set the daily limits (the data given to AI) and the cost limits on [BYO AI: guard].
- <span class="red bold">Set a spending limit on the side of the AI service too</span> (the budgets and limits of the Anthropic Console, OpenAI, Google Cloud, Azure). The limits of Exment apply only to the calls Exment knows.

## What Exment keeps
| What | Kept | Never kept |
| --- | --- | --- |
| The records of the AI calls | Who, when, which feature, table, provider, model, tokens, cost, size sent, how many masked, state, reason of a failure | What was sent, the answers, the files |
| The answers of AI-OCR | The values read, encrypted, until the person who asked takes them; then removed. Answers not taken in time (10 minutes) are removed too | The document, the name of the file |
| The conversation of the chatbot | Only in that tab of the browser, per user. Not on the server | The questions and answers (the server keeps only the record above) |
| The works of the AI workers | As "Records" in [BYO AI: AI agents](/byo_ai) | The full text sent and answered (kept encrypted only with `EXMENT_AI_AGENT_KEEP_FULL_TEXT=true`) |
| The data given to AI | The counts by day (400 days) | The data itself |
| The consent to AI-OCR | Per person: when they clicked OK, and the provider of then | |

### The chatbot on a shared PC
- The conversation is kept only in that tab of the browser, per user. When another person logs in, the conversation of the person before is removed from the tab.
- It is removed from the tab at the logout too, and when the session is over and the login page is shown.
- <span class="red bold">On a shared PC, log out and close the tab (the browser) when you are done.</span>

### See the records of the AI calls
Open [See the records of the AI calls] on [BYO AI: data given to AI] (URL `/ai_usage`), or the link under "What the features of AI sent" on [BYO AI: guard] (URL `/ai_usage/records`).

- Each call of AI-OCR, the chatbot and the AI workers, newest first.
- Filter by days (the last 30 by default), feature, person and state.
- [CSV] gives the records of the filters (10,000 at most). A value starting with =, +, -, @ gets a ' before it, so that a spreadsheet does not read it as a formula.
- For the system administrators and the people with the permissions "BYO AI: manage the AI workers" or "Audit".

## Recommended settings
1. Turn on only the features you use, and limit who may use them with role groups.
2. On [BYO AI: guard], limit the providers and models (only contracts whose data is not used for training). Gemini with a paid key only.
3. Set "Not given to AI" on the columns of personal or confidential data, and "Hidden from AI" on the tables of HR and such.
4. Keep the masking on, and add the forms of your company.
5. Set the daily limits and the cost limits, and a spending limit on the side of the AI service too.
6. Tell the people who use AI-OCR not to read documents showing what must not go to an AI.
7. Check "Records of the AI calls" and "Data given to AI" from time to time.

## Related
- [BYO AI: AI agents](/byo_ai)
- [MCP server (use from AI)](/mcp)
- [Feature management](/feature)
- [Encrypted columns](/column_encrypted)
