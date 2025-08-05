import React, { useState, useEffect, useRef } from 'react';
import SortingVisualizer from './components/SortingVisualizer';
import ControlPanel from './components/ControlPanel';
import { bubbleSort, bubbleSortInfo } from './algorithms/bubbleSort';
import { selectionSort, selectionSortInfo } from './algorithms/selectionSort';
import { insertionSort, insertionSortInfo } from './algorithms/insertionSort';
import { mergeSort, mergeSortInfo } from './algorithms/mergeSort';
import { quickSort, quickSortInfo } from './algorithms/quickSort';

const App = () => {
  const [array, setArray] = useState([]);
  const [algorithm, setAlgorithm] = useState('bubble');
  const [speed, setSpeed] = useState(5);
  const [arraySize, setArraySize] = useState(50);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [comparing, setComparing] = useState([]);
  const [swapping, setSwapping] = useState([]);
  const [sorted, setSorted] = useState([]);
  
  const animationRef = useRef(null);
  const generatorRef = useRef(null);

  // Algorithm mapping
  const algorithms = {
    bubble: { func: bubbleSort, info: bubbleSortInfo },
    selection: { func: selectionSort, info: selectionSortInfo },
    insertion: { func: insertionSort, info: insertionSortInfo },
    merge: { func: mergeSort, info: mergeSortInfo },
    quick: { func: quickSort, info: quickSortInfo }
  };

  // Generate random array
  const generateArray = () => {
    const newArray = [];
    for (let i = 0; i < arraySize; i++) {
      newArray.push(Math.floor(Math.random() * 300) + 10);
    }
    setArray(newArray);
    resetVisualization();
  };

  // Reset visualization state
  const resetVisualization = () => {
    setIsRunning(false);
    setIsPaused(false);
    setComparing([]);
    setSwapping([]);
    setSorted([]);
    if (animationRef.current) {
      clearTimeout(animationRef.current);
    }
    generatorRef.current = null;
  };

  // Start sorting animation
  const startSorting = () => {
    if (isPaused && generatorRef.current) {
      setIsPaused(false);
      setIsRunning(true);
      runAnimation();
      return;
    }

    const sortingAlgorithm = algorithms[algorithm].func;
    generatorRef.current = sortingAlgorithm(array);
    setIsRunning(true);
    setIsPaused(false);
    runAnimation();
  };

  // Run animation step by step
  const runAnimation = () => {
    if (!generatorRef.current) return;

    const step = generatorRef.current.next();
    
    if (step.done) {
      setIsRunning(false);
      return;
    }

    const { array: newArray, comparing: comp, swapping: swap, sorted: sort } = step.value;
    
    setArray(newArray);
    setComparing(comp);
    setSwapping(swap);
    setSorted(sort);

    const delay = 1000 / speed; // Convert speed to delay
    animationRef.current = setTimeout(() => {
      if (!isPaused) {
        runAnimation();
      }
    }, delay);
  };

  // Pause/Resume sorting
  const pauseSorting = () => {
    if (isRunning) {
      setIsPaused(!isPaused);
      if (!isPaused) {
        // Pausing
        if (animationRef.current) {
          clearTimeout(animationRef.current);
        }
      } else {
        // Resuming
        runAnimation();
      }
    }
  };

  // Reset everything
  const resetSorting = () => {
    resetVisualization();
    generateArray();
  };

  // Generate array on component mount and when array size changes
  useEffect(() => {
    generateArray();
  }, [arraySize]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, []);

  const maxValue = Math.max(...array);

  return (
    <div className="app">
      <div className="app-container">
        <ControlPanel
          algorithm={algorithm}
          setAlgorithm={setAlgorithm}
          speed={speed}
          setSpeed={setSpeed}
          arraySize={arraySize}
          setArraySize={setArraySize}
          isRunning={isRunning}
          isPaused={isPaused}
          onStart={startSorting}
          onPause={pauseSorting}
          onReset={resetSorting}
          onGenerateArray={generateArray}
          algorithmInfo={algorithms[algorithm].info}
        />
        
        <div className="visualizer-section">
          <SortingVisualizer
            array={array}
            comparing={comparing}
            swapping={swapping}
            sorted={sorted}
            maxValue={maxValue}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
