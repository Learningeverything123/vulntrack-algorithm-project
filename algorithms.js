/*
 * VulnTrack: the two algorithms assessed in COMP 3305.
 * Neither algorithm uses Array.sort(), Array.find(), or Array.indexOf().
 */
(function (root) {
  "use strict";

  /**
   * MERGE SORT: sort a COPY of the vulnerabilities by descending severity.
   * Time: O(n log n) in best, average, and worst cases.
   * Auxiliary space: O(n) for the temporary arrays.
   * Returns the sorted data and number of severity comparisons.
   */
  function mergeSortBySeverity(records) {
    let comparisons = 0;

    function mergeSort(items) {
      // Base case: a list with 0 or 1 items is already sorted.
      if (items.length <= 1) return items;

      // Divide the list into two smaller halves.
      const middle = Math.floor(items.length / 2);
      const left = mergeSort(items.slice(0, middle));
      const right = mergeSort(items.slice(middle));

      // Merge the two sorted halves, highest risk first.
      const merged = [];
      let i = 0;
      let j = 0;
      while (i < left.length && j < right.length) {
        comparisons++;
        if (left[i].severity >= right[j].severity) {
          merged.push(left[i]);
          i++;
        } else {
          merged.push(right[j]);
          j++;
        }
      }

      // Copy any remaining items. Only one side can have leftovers.
      while (i < left.length) {
        merged.push(left[i]);
        i++;
      }
      while (j < right.length) {
        merged.push(right[j]);
        j++;
      }
      return merged;
    }

    return { sorted: mergeSort(records.slice()), comparisons };
  }

  /**
   * LINEAR SEARCH: scan records from first to last until ID matches.
   * Best case: O(1). Average and worst cases: O(n).
   * Auxiliary space: O(1).
   * An unsuccessful search must inspect all n records.
   */
  function linearSearchById(records, targetId) {
    const normalizedTarget = targetId.trim().toUpperCase();
    let comparisons = 0;
    for (let i = 0; i < records.length; i++) {
      comparisons++;
      if (records[i].id.toUpperCase() === normalizedTarget) {
        return { index: i, comparisons };
      }
    }
    return { index: -1, comparisons };
  }

  const exported = { mergeSortBySeverity, linearSearchById };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = exported; // Allows tests to run with Node.js.
  }
  if (root) root.VulnAlgorithms = exported; // Allows browser app to use it.
})(typeof window !== "undefined" ? window : null);
