# Record templates
A combination of parent data and child data that you often use can be used as a template. On the page to make new data, choose a template: the create page opens with its values and its child data (one to many) filled in.

Note: This feature can be used in Exment v8.0.0 and later. It is off at first. In "[Feature management](/feature)", set "Record templates" to "Use".

## Preparation
1. Make a [view](/view) that decides which data are templates. For example, add a YES/NO column "Template" and make a view filtered by "Template is YES".
1. Make the data to be templates so that they are in that view (for example, set "Template" to YES).
1. In the [table settings](/table), choose that view in "View of the templates".

## How to use
On the page to make new data, press [From a template] at the top and choose a template. As with "Duplicate as new" in the list, the create page opens with the values and the child data (one to many) filled in.

- When you save, new data and new child data are made. The data of the template does not change.
- Files and auto numbers are not copied (the same as "Duplicate as new").
- Only the data of the view that the viewer may read is listed (up to 50, in the order of the view).
- It is not shown on the page to edit data.
