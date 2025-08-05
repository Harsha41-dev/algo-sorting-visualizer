import React from 'react';

const ControlPanel = ({
  algorithm,
  setAlgorithm,
  speed,
  setSpeed,
  arraySize,
  setArraySize,
  isRunning,
  isPaused,
  onStart,
  onPause,
  onReset,
  onGenerateArray,
  algorithmInfo
}) => {
  const algorithms = [
    { value: 'bubble', label: 'Bubble Sort' },
    { value: 'selection', label: 'Selection Sort' },
    { value: 'insertion', label: 'Insertion Sort' },
    { value: 'merge', label: 'Merge Sort' },
    { value: 'quick', label: 'Quick Sort' }
  ];

  return (
    <div className="control-panel">
      <div className="control-section">
        <h2>Sorting Visualizer</h2>
        
        <div className="control-group">
          <label>Algorithm:</label>
          <select 
            value={algorithm} 
            onChange={(e) => setAlgorithm(e.target.value)}
            disabled={isRunning}
          >
            {algorithms.map(alg => (
              <option key={alg.value} value={alg.value}>
                {alg.label}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label>Speed: {speed}x</label>
          <input
            type="range"
            min="1"
            max="10"
            value={speed}
            onChange={(e) => setSpeed(parseInt(e.target.value))}
            disabled={isRunning}
          />
        </div>

        <div className="control-group">
          <label>Array Size: {arraySize}</label>
          <input
            type="range"
            min="10"
            max="200"
            value={arraySize}
            onChange={(e) => setArraySize(parseInt(e.target.value))}
            disabled={isRunning}
          />
        </div>

        <div className="button-group">
          <button 
            onClick={onStart} 
            disabled={isRunning}
            className="btn btn-primary"
          >
            Start Sorting
          </button>
          
          <button 
            onClick={onPause} 
            disabled={!isRunning}
            className="btn btn-secondary"
          >
            {isPaused ? 'Resume' : 'Pause'}
          </button>
          
          <button 
            onClick={onReset}
            className="btn btn-danger"
          >
            Reset
          </button>
          
          <button 
            onClick={onGenerateArray}
            disabled={isRunning}
            className="btn btn-success"
          >
            Generate New Array
          </button>
        </div>
      </div>

      {algorithmInfo && (
        <div className="algorithm-info">
          <h3>{algorithmInfo.name}</h3>
          <p><strong>Time Complexity:</strong> {algorithmInfo.timeComplexity}</p>
          <p><strong>Space Complexity:</strong> {algorithmInfo.spaceComplexity}</p>
          <p><strong>Description:</strong> {algorithmInfo.description}</p>
        </div>
      )}

      <div className="legend">
        <h4>Legend:</h4>
        <div className="legend-item">
          <div className="legend-color default"></div>
          <span>Unsorted</span>
        </div>
        <div className="legend-item">
          <div className="legend-color comparing"></div>
          <span>Comparing</span>
        </div>
        <div className="legend-item">
          <div className="legend-color swapping"></div>
          <span>Swapping</span>
        </div>
        <div className="legend-item">
          <div className="legend-color sorted"></div>
          <span>Sorted</span>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
