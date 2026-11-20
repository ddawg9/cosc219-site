# Lab 8 — Debugging worksheet

Fill one block in for each fault you find. **The reasoning is what is marked**, not the fix — a one-line correction with no explanation earns very little.

Copy the block as many times as you need.


## Fault 1

**Symptom: The pages html skips a level.**

**How I found it: I Inspected the lines.**

**Cause:** The headings are out of order.

**Fix:** Changed h3 to h2.

**Lecture: add after**


## Fault 2

**Symptom**: The search input had no label.

**How I found it**: I was analysing each line and saw the placeholder, which made me realise it needed a label.

**Cause**: A placeholder does not mean it can replace a proper label.

**Fix**: added a label for for the search input.

**Lecture** add after


## Fault 3

**Symptom**: On a smaller screen the search input can overflow.

**How I found it**: I opened the site and tested it on smaller screen sizes. 

**Cause**: The defaulted content-box add padding and borders.

**Fix**: Applied a border-box to all elements.

**Lecture:** Lecture 4


## Fault 4

**Symptom**: Pressing tab did not show which thing was selected.

**How I found it**: I navigated the page without a mouse.

**Cause: The css removed it.**

**Fix: Added a visible focus outline.**

**Lecture**: Lecture 4


## Fault 5

**Symptom**: The filtering doesn’t work properly because the values have different types.

**How I found it**: I inspected the comparison in matches()

**Cause**: It allowed for automatic type conversion.

**Fix**: Change == to === so that it is matching types aswell

**Lecture**: lecture 7


## Fault 6

**Symptom**: trails were not appearing in the correct distance order.

**How I found it**: I got a hint from the checker, and after inputting multiple trails onto the site i figured it out.

**Cause**: The default sort does not compare the values properly and the sort modifies the original array

**Fix**: Used a different comparing system and used a copy of the array.

**Lecture** lcture 9


## Fault 7

**Symptom**: Trail names are inserted as html

**How I found it**: I struggled so I used the checker a to find it and looking at it I figured it out the issue with it.

**Cause**: It thinks the strings are html so someone may put malicious html text into it

**Fix**: Created seperate elements and used textContent to safely insert the trail info

**Lecture**: lecture 13


## Fault 8

**Symptom**: The page reloads and resets.

**How I found it**: It took me a while, I used the check html and the fact it kept refreshing gave me a hint. I eventually found it by clicking apply and I saw it refresh.

**Cause**: The default behaviour was not prevented.

**Fix: I added an event to prevent the default before apply() was called.**

**Lecture** lecture 14


## One more thing

**Which fault took you longest, and why?**

Fault 8 took me the longest because it took me a while to figure out what was going wrong and why.

**Which one would you never have found without the checker?**

I don’t think I would have found fault seven without the checker because something that seems that small would not cross my mind.

