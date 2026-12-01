# Dark mode
The pages of the modern design can be used in dark colors, easier on the eyes at night or in a dark room.
This page is for the system administrators who turn it on, and for the people who use it.

Note: this feature is available from Exment v7.3.1.
Note: it is off at first. A system administrator turns on "Dark mode" in "Settings: System" > "[Feature Management](/feature)".
Note: it works only when the [screen design](/system_setting?id=screen-design) is "Modern". With "Classic" nothing changes.

## Turn it on (system administrators)
1. Sign in as a system administrator.
2. Open "Settings: System" > "[Feature Management](/feature)".
3. In "Dark mode" of "Features of Exment", turn "Use" on and press [Save].

Turning it on does not make every page dark at once: each person chooses in their own settings ("Follow the OS" at first).

!["Dark mode" in Feature Management](img/dark_mode/k01_feature_row.png)

## Choose your color mode (users)
1. Press your name at the top right and open "Setting" (User Setting).
2. In "Color mode", choose one of the following.
3. Press [Save].

| Color mode | Pages |
|---|---|
| Follow the OS (default) | Dark when the computer or phone is set to dark, light when it is set to light |
| Light | Always light |
| Dark | Always dark |

!["Color mode" in User Setting](img/dark_mode/k02_user_brightness.png)

![The dashboard in dark mode](img/dark_mode/k03_dashboard.png)

![A data list in dark mode](img/dark_mode/k04_data_list.png)

## What stays light
To stay easy to read, these keep their own colors in dark mode:

- pictures (the logo, attached photos...)
- charts
- the previews and PDFs of documents
- the text being written in a rich text field (its toolbar is dark)
- the sign-in page (before signing in, whose setting it is is not known)

## Colors (skins)
The color chosen as "Skin" in the system settings (blue, yellow, green, purple, red, black) becomes a slightly lighter color in dark mode, readable on the dark ground. The contrast of the text meets WCAG AA (4.5:1 or more).

## Common problems
| Problem | What to check |
|---|---|
| "Color mode" is not shown | Is "Dark mode" turned on? Is the screen design "Modern"? |
| "Follow the OS" is not dark | Is the computer or phone set to dark (dark mode, appearance)? Does the browser follow the OS? |
| Some parts stay light | Pages made outside Exment, such as some plugin pages, may stay light |

## Related
- [Feature Management](/feature)
- [System setting (screen design)](/system_setting?id=screen-design)
