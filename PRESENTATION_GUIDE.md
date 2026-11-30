# VulnTrack: Ten-Minute Presentation Guide

**Presentation date:** To be announced

| Time | What to present |
|---|---|
| 0:00-1:00 | Introduce VulnTrack and the problem: keeping vulnerability records findable and ordered by severity. Clarify that it is an educational tracker, not a scanner. |
| 1:00-2:30 | Show the dashboard, the fictional sample records, severity totals, and risk labels. |
| 2:30-3:30 | Add `CVE-2026-12345` with a description and severity `7.5`. Point out validation and duplicate-ID checking. |
| 3:30-5:00 | Search for `CVE-DEMO-003`. Explain that Linear Search checks records left to right and the displayed comparison count is specific to this run. |
| 5:00-7:00 | Sort by severity. Explain Merge Sort's divide, recursively sort, and merge steps. Show highest risk first. |
| 7:00-8:30 | Present Big-O results: Merge Sort `O(n log n)` time and `O(n)` space; Linear Search `O(1)` best case, `O(n)` average/worst time, and `O(1)` extra space. Mention the Big O Calc result and the mathematical reasoning. |
| 8:30-9:30 | Explain implementation files, browser local storage, and limitations. Emphasize fictional sample data and that there is no scanning or CVE verification. |
| 9:30-10:00 | Show the public GitHub repository link from the project document and summarize the result. |

## Demo preparation

1. Open `index.html` in a browser before presenting.
2. If necessary, select **Reset sample data** so the five demo records appear.
3. Search `CVE-DEMO-003`.
4. Sort by severity.
5. Add `CVE-2026-12345`, `Example access control weakness`, and `7.5`.
6. Keep the report's Big-O table available to explain the complexity.
