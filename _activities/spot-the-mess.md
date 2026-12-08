---
title: "Spot the mess"
summary: "Hand people a real messy spreadsheet and ask them to find everything wrong with it. Data Carpentry's classic exercise shows what 'not FAIR' looks like in practice, gets a few laughs and needs no theory."
barrier: "\"It's dry admin, not 'real' research\""
audience_label: "Students, PhDs, researchers – any size"
group_size: "Pairs"
time: "15–20 min"
prep: "Download the messy spreadsheet and check it opens on the devices people will use. Have the list of common mistakes on your screen."
materials: "The messy survey spreadsheet ([Data Carpentry](https://datacarpentry.org), on Figshare), a laptop or tablet per pair; the common mistakes list as your answer key"
drop_in: "2–3 minutes a visitor. One tab of the spreadsheet printed as a big poster, sticky notes."
source: "[Data Carpentry](https://datacarpentry.org), Spreadsheets for ecologists: \"Formatting data tables in spreadsheets\" exercise and \"Common spreadsheet errors\". Reused unchanged."
source_url: "https://datacarpentry.github.io/spreadsheet-ecology-lesson/01-format-data.html"
licence: "[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) ([Data Carpentry](https://datacarpentry.org) lesson materials). This run-sheet and stand sign: CC BY 4.0."
playbook: [communicate-advocate]
# For Build a session (values in _data/choices.yml)
audience: [phd-student, researcher, postdoc, rdm-peer]
scenario: [starting-project, mid-project, training-team, advocating-internally]
dataType: [spreadsheet, mixed]
intent: [motivate, hands-on-exercise, how-to]
tags: [activity, game, spreadsheet, hands-on]
---

This game uses Data Carpentry's messy spreadsheet exercise as it is. Download the data from the [lesson page](https://datacarpentry.github.io/spreadsheet-ecology-lesson/01-format-data.html) (direct link: [messy survey data on Figshare](https://ndownloader.figshare.com/files/2252083)). This page adds a quick run-sheet and a stand sign.

## How to run it (15–20 min)

1. **Set it up (2 min).** Make sure each pair has the file open in a spreadsheet program. The data is survey records from an ecology study, with tabs for 2013 and 2014.
2. **Hunt (10 min).** Give Data Carpentry's instructions: with the person next to you, identify what is wrong with this spreadsheet, and discuss the steps you would need to take to clean up the 2013 and 2014 tabs and put them together in one spreadsheet. Remind them to create a new file or tab for the cleaned data and never to change the original.
3. **Share back (5 min).** Go round the room. Each pair names one problem nobody else has mentioned yet. Tally them on the board.
4. **Wrap up (3 min).** Show Data Carpentry's [common spreadsheet errors](https://datacarpentry.github.io/spreadsheet-ecology-lesson/02-common-mistakes.html) and tick off the ones the room found.

## Debrief questions

- If this landed in your inbox in two years, could you use it?
- Which of these mistakes do you see in your own spreadsheets?
- Which would stop a computer reading the data, and which would stop a person understanding it?

## Facilitator tip

Data Carpentry's own guidance is to use the common errors page only as a reference for discussion, not to walk through it. Don't try to cover the whole list. If a pair stalls, point them to one tab and ask what they'd need to change to combine it with the other.

## Run it as a drop-in stand

Print one tab of the messy spreadsheet as a big poster (A1 or A2, or four A3 sheets taped together) in a faculty foyer or atrium, and let passers-by find the problems.

- **Bring:** the poster, sticky notes, pens, the sign below, and the common errors list printed on a separate sheet.
- **Set up:** put the poster at eye level with sticky notes and pens next to it. Keep a running tally on the sign.
- **A visit:** spot a problem, write it on a sticky note and stick it where it is. Most people stop to read what others have found, then try to find one nobody has spotted yet.
- **Keep it going:** update the tally through the day. Pin up the common errors list at the end of the day, or at a set time ("Answers at 3pm") to bring people back.
- **Follow up:** put a poster from the [promo kit]({{ '/promo/' | relative_url }}) next to the stand with a QR code for your next session.

## Make it yours

Data Carpentry's dataset is ecology survey data, but the mistakes are the same in any field. If your audience works with very different data, you can use a messy table from your own institution instead, keeping the same kinds of mistake. Module 03 uses an imaging example from EuroBioimaging training material.

<div class="print-sheet">
<div class="sheet-kicker">Facilitator answer key – keep to yourself</div>
<h3>Common spreadsheet errors</h3>
<p class="print-hint">The headings from Data Carpentry's <a href="https://datacarpentry.github.io/spreadsheet-ecology-lesson/02-common-mistakes.html">Common spreadsheet errors</a>, CC BY 4.0. Each has an explanation and examples on the lesson page.</p>
<ol>
<li>Using multiple tables</li>
<li>Using multiple tabs</li>
<li>Not filling in zeros</li>
<li>Using problematic null values</li>
<li>Using formatting to convey information</li>
<li>Using formatting to make the data sheet look pretty</li>
<li>Placing comments or units in cells</li>
<li>Entering more than one piece of information in a cell</li>
<li>Using problematic field names</li>
<li>Using special characters in data</li>
<li>Inclusion of metadata in data table</li>
<li>Date formatting</li>
</ol>
</div>

<div class="print-sheet stand-sign">
<div class="sheet-kicker">Stand sign – print A4 or A3</div>
<h3>Spot the mess</h3>
<p class="sign-sub">Someone shared this spreadsheet for reuse. How many problems can you find?</p>
<ol>
<li>Spot a problem in the spreadsheet.</li>
<li>Write it on a sticky note and stick it on.</li>
<li>Found one nobody else has? Nice.</li>
</ol>
<p class="sign-tally">Problems found so far: ______</p>
<p class="print-hint">Exercise from Data Carpentry, Spreadsheets for ecologists (CC BY 4.0).</p>
</div>
