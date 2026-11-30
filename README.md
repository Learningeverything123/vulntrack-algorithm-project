# VulnTrack - Educational Vulnerability Tracker


VulnTrack is a small browser application for recording sample vulnerabilities, finding a CVE ID, and prioritizing records by severity. It demonstrates **Merge Sort** and **Linear Search** with visible comparison counts.


> This is a class project, not a vulnerability scanner. The included `CVE-DEMO-*` records are fictional examples and are not verified real CVEs. Records are saved in the current browser's local storage.


## Run it


1. Download or clone this repository.
2. Open `index.html` in a modern browser. No packages or internet access are required after download.
3. Search for `CVE-DEMO-003` and observe the number of records checked.
4. Select **Sort by severity** to order the records from highest score to lowest.
5. Add a sample record using a CVE-shaped ID such as `CVE-2026-12345`, a description, and a score from 0 to 10.


Use **Reset sample data** to restore the five fictional starting records. Data is local to the browser and does not sync between computers.


## Algorithms and complexity


### Merge Sort


The app uses a recursive Merge Sort to sort a copy of the records by severity in descending order. It does not call JavaScript's built-in `Array.sort()`.


- Best, average, and worst-case time: `O(n log n)`
- Auxiliary space: `O(n)`
- Recurrence: `T(n) = 2T(n/2) + O(n)`


### Linear Search


The app scans IDs from left to right and stops when it finds a case-insensitive exact match. It does not call `find()` or `indexOf()`.


- Best-case time: `O(1)` when the first record matches
- Average and worst-case time: `O(n)`
- Auxiliary space: `O(1)`


Here, `n` means the number of records. The comparison count shown by the app is the work for that specific run; Big-O describes how work grows as `n` grows.


The project algorithms were entered into [Big O Calc](https://www.bigocalc.com/). The tool reported `O(n log n)` time and `O(n)` extra space for Merge Sort, and `O(n)` worst-case time and `O(1)` extra space for Linear Search. The results match the mathematical analysis. An automated calculator is an estimate, so the report also explains the reasoning.


## Files


- `index.html` - Dashboard, forms, and records table.
- `styles.css` - Responsive dashboard styles.
- `algorithms.js` - Handwritten Merge Sort and Linear Search implementations.
- `app.js` - Validation, local storage, rendering, and user actions.
- `tests/algorithms.test.js` - Optional Node.js tests for the algorithm functions.
- `PRESENTATION_GUIDE.md` - Ten-minute presentation outline and demo sequence.


## Limitations and safe use


VulnTrack does not scan devices, query a vulnerability database, confirm whether a CVE exists, or recommend remediation. Do not enter real company or personal security information. Use fictional or public examples only. The severity score is entered by the user; the program does not calculate CVSS.


## GitHub and class submission


Public repository: https://github.com/Learningeverything123/vulntrack-algorithm-project. Include this link in the project document when submitting the PDF to Canvas. For the in-person presentation, use the ten-minute outline in `PRESENTATION_GUIDE.md` and demonstrate the app in a browser.

