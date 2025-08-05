import React from 'react';

const SortingVisualizer = ({ 
  array, 
  comparing, 
  swapping, 
  sorted,
  maxValue 
}) => {
  const getBarHeight = (value) => {
    return (value / maxValue) * 400; // Max height of 400px
  };

  const getBarColor = (index) => {
    if (sorted.includes(index)) {
      return '#9c27b0'; // Purple for sorted
    }
    if (comparing.includes(index)) {
      return '#f44336'; // Red for comparing
    }
    if (swapping.includes(index)) {
      return '#4caf50'; // Green for swapping
    }
    return '#2196f3'; // Blue for default
  };

  const getBarWidth = () => {
    const containerWidth = 800; // Fixed container width
    const spacing = 2;
    return Math.max(2, (containerWidth - (array.length * spacing)) / array.length);
  };

  return (
    <div className="visualizer-container">
      <div className="array-container">
        {array.map((value, index) => (
          <div
            key={index}
            className="array-bar"
            style={{
              height: `${getBarHeight(value)}px`,
              width: `${getBarWidth()}px`,
              backgroundColor: getBarColor(index),
              margin: '0 1px',
              display: 'inline-block',
              transition: 'all 0.3s ease',
              borderRadius: '2px 2px 0 0',
              position: 'relative'
            }}
          >
            {array.length <= 50 && (
              <span className="bar-value">
                {value}
              </span>
            )}
          </div>
        ))}
      </div>
      
      <div className="array-info">
        <p>Array Length: {array.length}</p>
        <p>
          Status: 
          {comparing.length > 0 && <span className="status comparing"> Comparing</span>}
          {swapping.length > 0 && <span className="status swapping"> Swapping</span>}
          {sorted.length === array.length && <span className="status sorted"> Sorted!</span>}
          {comparing.length === 0 && swapping.length === 0 && sorted.length < array.length && 
            <span className="status default"> Ready</span>
          }
        </p>
      </div>
    </div>
  );
};

export default SortingVisualizer;
