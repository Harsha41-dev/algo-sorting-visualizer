export function* insertionSort(array) {
  const arr = [...array];
  const n = arr.length;
  
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;
    
    // Highlight the key element
    yield {
      array: [...arr],
      comparing: [i],
      swapping: [],
      sorted: Array.from({length: i}, (_, k) => k)
    };
    
    while (j >= 0 && arr[j] > key) {
      // Highlight elements being compared
      yield {
        array: [...arr],
        comparing: [j, j + 1],
        swapping: [],
        sorted: []
      };
      
      arr[j + 1] = arr[j];
      
      // Show the shift
      yield {
        array: [...arr],
        comparing: [],
        swapping: [j, j + 1],
        sorted: []
      };
      
      j--;
    }
    
    arr[j + 1] = key;
    
    // Show final placement
    yield {
      array: [...arr],
      comparing: [],
      swapping: [j + 1],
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

export const insertionSortInfo = {
  name: "Insertion Sort",
  timeComplexity: "O(n²)",
  spaceComplexity: "O(1)",
  description: "Builds the sorted array one element at a time by inserting each element into its correct position."
};
