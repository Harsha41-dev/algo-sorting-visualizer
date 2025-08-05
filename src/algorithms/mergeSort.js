export function* mergeSort(array) {
  const arr = [...array];
  const animations = [];
  
  function* mergeSortHelper(arr, left, right) {
    if (left >= right) return;
    
    const mid = Math.floor((left + right) / 2);
    
    yield* mergeSortHelper(arr, left, mid);
    yield* mergeSortHelper(arr, mid + 1, right);
    yield* merge(arr, left, mid, right);
  }
  
  function* merge(arr, left, mid, right) {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);
    
    let i = 0, j = 0, k = left;
    
    while (i < leftArr.length && j < rightArr.length) {
      // Highlight elements being compared
      yield {
        array: [...arr],
        comparing: [left + i, mid + 1 + j],
        swapping: [],
        sorted: []
      };
      
      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }
      
      // Show the merge operation
      yield {
        array: [...arr],
        comparing: [],
        swapping: [k],
        sorted: []
      };
      
      k++;
    }
    
    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      yield {
        array: [...arr],
        comparing: [],
        swapping: [k],
        sorted: []
      };
      i++;
      k++;
    }
    
    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      yield {
        array: [...arr],
        comparing: [],
        swapping: [k],
        sorted: []
      };
      j++;
      k++;
    }
    
    // Highlight merged section
    yield {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: Array.from({length: right - left + 1}, (_, idx) => left + idx)
    };
  }
  
  yield* mergeSortHelper(arr, 0, arr.length - 1);
  
  // Mark all elements as sorted
  yield {
    array: [...arr],
    comparing: [],
    swapping: [],
    sorted: Array.from({length: arr.length}, (_, i) => i)
  };
}

export const mergeSortInfo = {
  name: "Merge Sort",
  timeComplexity: "O(n log n)",
  spaceComplexity: "O(n)",
  description: "Divides the array into halves, sorts them separately, and then merges the sorted halves."
};
