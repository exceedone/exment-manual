# One icon set
The icons of the modern design can all come from one set (Lucide). The lines of the icons have one width, and the pages look tidier.
This page is for the system administrators who turn the feature on.

* This feature is available in Exment v7.3.2 or later.
* It is off at first. While it is off, the icons are the same as before (Font Awesome).
* It works only when the [design of the screens](/system_setting?id=screen-design) is "Modern". With "Classic", nothing changes.

## Turning it on (system administrators)
1. Log in as a system administrator.
2. Open "Settings: System" → "[Feature Management](/feature)".
3. Under "Features of Exment", turn on "One icon set", and press [Save].

It is for the whole site. There is no setting for each user.

## What changes, and what does not
- The icons of Exment's pages (the menu, the buttons, the action column of a list, the boxes of the dashboard...) become the Lucide icon with the same meaning.
- An icon has the color of the text. It follows the skin and the dark mode.
- An icon with no match (the logos of companies, for example) stays as it was. An icon chosen for a menu becomes Lucide when there is a match, and stays as it was otherwise.
- When a page is printed, the icons are printed as before (Font Awesome), so that they do not disappear when backgrounds are not printed.
- With the high contrast of Windows (contrast themes), the icons are shown in the color of the text.

## Sites with a CSP on the server
If your web server or reverse proxy adds a Content-Security-Policy (CSP) header, add `data:` to `img-src`. The icons are drawn with `data:` images in the stylesheet, and without `data:` they are not shown.

Example: `Content-Security-Policy: img-src 'self' data:; ...`

A site without a CSP needs nothing.

## Related
- [Feature Management](/feature)
- [System settings (design of the screens)](/system_setting?id=screen-design)
- Lucide (ISC license): https://lucide.dev
