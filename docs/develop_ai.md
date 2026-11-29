# Develop with AI coding tools
How to build Exment plugins with AI coding tools such as Claude Code, GitHub Copilot and Cursor.  
The idea is the same with any tool: **give it the right material, never give it secrets, and check what it made yourself.**

## The flow
<svg class="flow" viewBox="0 0 760 300" role="img" aria-label="The flow of development with an AI tool">
<title>You ask the AI tool; it reads the Exment source and the manual and writes the plugin code. After the checks and a test on a local Exment, you upload it. When it does not work, the AI fixes it</title>
<defs><marker id="ai1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="110" width="130" height="72" rx="8"/><text x="75" y="134">You</text><text class="sub" x="75" y="158">ask, review</text>
<rect class="box" x="190" y="10" width="180" height="62" rx="8"/><text x="280" y="32">Material to read</text><text class="sub" x="280" y="54">Exment source, manual</text>
<rect class="box main" x="190" y="110" width="180" height="72" rx="8"/><text x="280" y="134">AI coding</text><text x="280" y="158">tool</text>
<rect class="box" x="410" y="110" width="150" height="72" rx="8"/><text x="485" y="134">Plugin</text><text x="485" y="158">code</text>
<rect class="box" x="600" y="10" width="150" height="72" rx="8"/><text x="675" y="34">Checks</text><text class="sub" x="675" y="58">php -l, PHPStan</text>
<rect class="box" x="600" y="110" width="150" height="72" rx="8"/><text x="675" y="134">Try it locally</text><text class="sub" x="675" y="158">Exment on Docker</text>
<rect class="box" x="600" y="210" width="150" height="62" rx="8"/><text x="675" y="232">Upload</text><text class="sub" x="675" y="254">production last</text>
<path class="line" marker-end="url(#ai1)" d="M140 136H188"/>
<path class="line" marker-end="url(#ai1)" d="M188 158H142"/>
<path class="line" marker-end="url(#ai1)" d="M280 72V108"/>
<path class="line" marker-end="url(#ai1)" d="M370 146H408"/>
<path class="line" marker-end="url(#ai1)" d="M560 130C580 130 580 46 598 46"/>
<path class="line" marker-end="url(#ai1)" d="M675 82V108"/>
<path class="line" marker-end="url(#ai1)" d="M675 182V208"/>
<path class="line" marker-end="url(#ai1)" d="M600 166H585V288H75V184"/>
<text class="sub" x="330" y="272">when it does not work, show the error and let it fix the code</text>
</svg>

## 1. Give the AI the right material
AI tools do not know Exment well. They may write old patterns or call functions that do not exist.  
Keep **the Exment source of the same version as your site** next to your plugin, and let the tool read it.

~~~bash
mkdir exment-dev && cd exment-dev
# Exment to read (the tag of the version of your site, e.g. v7.2.9)
git clone --depth 1 -b v7.2.9 https://github.com/exceedone/exment.git exment
# sample plugins
git clone --depth 1 https://github.com/exment-git/plugin-sample.git plugin-sample
# your plugin (your own repository)
mkdir HelloExment
~~~

Good material for the AI:

| What | Where |
| --- | --- |
| The plugin types | `exment/src/Enums/PluginType.php` |
| The class to extend for each type | `exment/src/Services/Plugin/Plugin*Base.php` |
| The checks of config.json | `exment/src/Services/Plugin/PluginInstaller.php`, `exment/src/Validator/PluginNamespaceRule.php` |
| How to develop Exment itself | `exment/docs/development.md` |
| This manual | [Your first plugin](/plugin_first), [Plugin creation method](/plugin_quickstart), [Plugin reference](/plugin_reference). The Markdown source is in `docs/` of [exceedone/exment-manual](https://github.com/exceedone/exment-manual) |
| Examples | `plugin-sample/`, and the official plugins in [exceedone/exment-plugins](https://github.com/exceedone/exment-plugins) |

## 2. A prompt template
Copy it and replace the parts in `( )`.

~~~text
Make an Exment plugin.

- Type: (page / dashboard / view / button / event / validator / batch / api / import / export / document / script / style / crud)
- What it does: (e.g. a page that lists this month's records of the "information" table)
- Tables and columns: (e.g. information: title, priority)
- Exment version: (e.g. 7.2.9). The source to read is in ../exment.

Rules:
- Use the same structure as "Your first plugin" in the Exment manual (https://exment.net/docs/plugin_first.html): config.json, Plugin.php, resources/views.
- config.json has plugin_name, plugin_view_name, uuid and plugin_type. Make a new uuid.
- The namespace is App\Plugins\(plugin_name in Pascal case).
- Use only the base classes and functions that exist in ../exment/src/Services/Plugin/. If something does not exist, do not invent it; say so.
- Read data with CustomTable::getEloquent(...)->getValueQuery() and check permissions with hasPermission(). No raw SQL.
- Put @csrf in forms and output values escaped with Blade.
- No API keys in the code; read them from the settings of setCustomOptionForm.
- At the end, list the files you made and how to test them.
~~~

## 3. An instructions file for your plugin repository
Many AI tools read an instructions file in the repository every time. The file name depends on the tool (for example `CLAUDE.md` for Claude Code, `.github/copilot-instructions.md` for GitHub Copilot, and `AGENTS.md` for several tools). Put the same content in the one your tool reads.

~~~markdown
# This repository
The Exment plugin "HelloExment" (type: page).

## Rules
- Structure: config.json, Plugin.php, resources/views/*.blade.php. It is zipped and uploaded.
- Namespace: App\Plugins\HelloExment. PHP in a subfolder: App\Plugins\HelloExment\(folder name).
- Exment version: 7.2.9. Check classes and functions in ../exment/src (same version) before using them.
- Read data with getValueQuery() and check permissions with hasPermission(). No raw SQL.
- Forms have @csrf; output is escaped with Blade. Do not use {!! !!}.
- No secrets (API keys, passwords) in the code or in Git. Let administrators set them with setCustomOptionForm.
- Raise the version in config.json when releasing.

## How to check
- Run php -l on every PHP file.
- Upload it to the local Exment (docker-exment) and try it on the screen.
~~~

## 4. Check what the AI made
Review AI code the same way you review code written by a person.

1. **Checks before running**: `php -l` and PHPStan ([Recommended development environment](/develop_environment#checking-the-code)).
2. **Try it locally**: upload it to the local Exment (Docker) and try it as a normal user too. Make sure the user cannot see data they should not see.
3. **What to look at**
   - The required fields of config.json, and the namespace.
   - Permissions: does it use `getValueQuery()` and `hasPermission()`? Does it read the database directly?
   - CSRF: do the forms have `@csrf`?
   - Escaping: is there unescaped Blade output (`{!! !!}`)?
   - Secrets: are keys or passwords written in the code?
   - Functions that do not exist (check the source even when there is no error).
4. **Production last**: upload to production only after it works locally.

## 5. What not to give the AI
- API keys, passwords, the contents of `.env`, the contents of a production database.
- Real data such as names and mail addresses of customers or staff. Use made-up data for tests.
- In the settings of your AI tool, decide which files it may send and which commands it may run.

## Development is not data work
There are two ways to use Exment from an AI. Choose by what you want to do.

| | Development (this page) | Data work |
| --- | --- | --- |
| What | Write plugin code | Search and summarize Exment data |
| The AI reads | The Exment source, the manual, your code | Exment data (only within the user's permissions) |
| Connection | None (local files only) | [MCP server](/mcp), [API](/api) |

### The MCP server
Exment has an MCP server that AI tools can connect to (v7.2.1 or later). In the current version it can only **read**.

<svg class="flow" viewBox="0 0 760 230" role="img" aria-label="How the MCP server works">
<title>An MCP-capable AI connects to the MCP server of Exment with an API key and reads data within that user's permissions. The tools used are written to the operation log</title>
<defs><marker id="ai2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="head" d="M0 0L10 5L0 10z"/></marker></defs>
<rect class="box" x="10" y="40" width="180" height="80" rx="8"/><text x="100" y="68">MCP-capable AI</text><text class="sub" x="100" y="94">the AI client</text>
<rect class="box main" x="270" y="40" width="170" height="80" rx="8"/><text x="355" y="68">MCP server</text><text class="sub" x="355" y="94">/api/mcp, read only</text>
<rect class="box" x="530" y="40" width="220" height="80" rx="8"/><text x="640" y="68">Exment data</text><text class="sub" x="640" y="94">only what the key's user may see</text>
<rect class="box" x="270" y="160" width="170" height="56" rx="8"/><text x="355" y="182">Operation log</text><text class="sub" x="355" y="202">the tools used</text>
<path class="line" marker-end="url(#ai2)" d="M190 72H268"/>
<path class="line" marker-end="url(#ai2)" d="M268 96H192"/>
<text class="sub" x="230" y="58">API key</text>
<path class="line" marker-end="url(#ai2)" d="M440 72H528"/>
<path class="line" marker-end="url(#ai2)" d="M528 96H442"/>
<path class="line" marker-end="url(#ai2)" d="M355 120V158"/>
</svg>

- Connect with an [API key](/api_key). Limit the key to the scopes (e.g. `value_read`) and tables you need.
- While you develop, connecting to a local Exment instead of production is safer.
- Details: [MCP server (use from AI)](/mcp).

## Next
- How to build each type: [Plugin creation method](/plugin_quickstart)
- [Plugin reference](/plugin_reference)
