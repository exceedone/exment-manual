# Plugin market
Install and update free plugins whose signatures are checked, from the screen.  
This feature is for system administrators. It is off at first.

Note: available in Exment v7.4.0 and later.

## What you can do
- See the free plugins that fit your Exment
- Install a plugin, update it to a new version, or go back to the version before
- Get notified when an installed plugin has a new version, or when a version turns out to have a problem

## How it keeps you safe
- **Signatures are checked**: the files of the plugins are signed by the developers of Exment. The signature and the content are checked before installing, so a file changed on the way is not installed.
- **Nothing is installed automatically**: installing, updating and going back happen only when a system administrator presses "Run" on a confirmation screen.
- **What is sent**: reading the market sends only the version of Exment. The name or domain of your site and the information of your users are not sent.
- **How often**: the market is read once a day, and when "Check now" is pressed.
- **Versions you cannot use are not shown**: versions that do not fit your Exment and PHP, versions taken back, and versions with a security problem are not listed.

## Getting started
1. Log in as a system administrator and open "Settings: System" → "Feature management".
2. Turn on "Plugin market" and press [Save].
3. Open "Settings: System" → "Plugin market" (URL `/plugin_market`).

## Installing or updating a plugin
1. In the list, press [Install] for the plugin (or [Update] when there is a new version).
2. Check the confirmation screen and press [Run].
3. The plugin appears on the "Plugins" screen. Set it up there, as before.

The version before an update is kept, so you can go back to it.

## Going back to the version before
If something goes wrong after an update, press [Back to x.y.z] in the list and [Run] on the confirmation screen. The settings, menus and permissions stay.

## Notifications
While the market is on, system administrators are notified (the bell at the top right; by email too for security matters):
- when an installed plugin has a new version
- when the installed version is taken back or has a security problem (update it, or go back to the version before)

## Sites without internet access
On another computer, get the zip of the plugin and the .json of the same name (its signed release information), and choose both together in the upload of the "Plugins" screen. The signature and the content are checked before installing; if they do not match, nothing is installed.

## When you cannot use it
- If the server turns off plugin uploads (`EXMENT_PLUGIN_UPLOAD_ENABLED=false`), nothing can be installed from the market either.
- On Exment SaaS (cloud), the versions of plugins are managed by the provider.
