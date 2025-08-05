export function* quickSort(array) {
  const arr = [...array];
  
  function* quickSortHelper(arr, low, high) {
    if (low < high) {
      const pivotIndex = yield* partition(arr, low, high);
      yield* quickSortHelper(arr, low, pivotIndex - 1);
      yield* quickSortHelper(arr, pivotIndex + 1, high);
    }
  }
  
  function* partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    
    // Highlight pivot
    yield {
      array: [...arr],
      comparing: [high],
      swapping: [],
      sorted: []
    };
    
    for (let j = low; j < high; j++) {
      // Highlight elements being compared with pivot
      yield {
        array: [...arr],
        comparing: [j, high],
        swapping: [],
        sorted: []
      };
      
      if (arr[j] < pivot) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          
          // Show swap
          yield {
            array: [...arr],
            comparing: [],
            swapping: [i, j],
            sorted: []
          };
        }
      }
    }
    
    // Place pivot in correct position
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    
    yield {
      array: [...arr],
      comparing: [],
      swapping: [i + 1, high],
      sorted: [i + 1]
    };
    
    return i + 1;
  }
  
  yield* quickSortHelper(arr, 0, arr.length - 1);
  
  // Mark all elements as sorted
  yield {
    array: [...arr],
    comparing: [],
    swapping: [],
    sorted: Array.from({length: arr.length}, (_, i) => i)
  };
}

export const quickSortInfo = {
  name: "Quick Sort",
  timeComplexity: "O(n log n) avg, O(n²) worst",
  spaceComplexity: "O(log n)",
  description: "Picks a pivot element and partitions the array around it, then recursively sorts the partitions."
};
