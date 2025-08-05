export function* selectionSort(array) {
  const arr = [...array];
  const n = arr.length;
  
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    
    // Highlight current minimum
    yield {
      array: [...arr],
      comparing: [i],
      swapping: [],
      sorted: Array.from({length: i}, (_, k) => k)
    };
    
    for (let j = i + 1; j < n; j++) {
      // Highlight elements being compared
      yield {
        array: [...arr],
        comparing: [minIndex, j],
        swapping: [],
        sorted: Array.from({length: i}, (_, k) => k)
      };
      
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    
    if (minIndex !== i) {
      // Swap elements
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
      
      // Highlight elements being swapped
      yield {
        array: [...arr],
        comparing: [],
        swapping: [i, minIndex],
        sorted: Array.from({length: i}, (_, k) => k)
      };
    }
    
    // Mark current element as sorted
    yield {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: Array.from({length: i + 1}, (_, k) => k)
    };
  }
  
  // Mark all elements as sorted
  yield {
    array: [...arr],
    comparing: [],
    swapping: [],
    sorted: Array.from({length: n}, (_, i) => i)
  };
}

export const selectionSortInfo = {
  name: "Selection Sort",
  timeComplexity: "O(n²)",
  spaceComplexity: "O(1)",
  description: "Finds the minimum element and places it at the beginning, then repeats for the remaining unsorted portion."
};
