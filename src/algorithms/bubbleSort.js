export function* bubbleSort(array) {
  const arr = [...array];
  const n = arr.length;
  
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Highlight elements being compared
      yield {
        array: [...arr],
        comparing: [j, j + 1],
        swapping: [],
        sorted: []
      };
      
      if (arr[j] > arr[j + 1]) {
        // Swap elements
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        
        // Highlight elements being swapped
        yield {
          array: [...arr],
          comparing: [],
          swapping: [j, j + 1],
          sorted: []
        };
      }
    }
    // Mark the last element as sorted
    yield {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: Array.from({length: i + 1}, (_, k) => n - 1 - k)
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

export const bubbleSortInfo = {
  name: "Bubble Sort",
  timeComplexity: "O(n²)",
  spaceComplexity: "O(1)",
  description: "Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order."
};
