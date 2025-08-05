# Sorting Visualizer

A beautiful and interactive sorting algorithm visualizer built with React. Watch how different sorting algorithms work in real-time with smooth animations and intuitive controls.

![Sorting Visualizer Demo](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## 🚀 Live Demo

[View Live Demo](https://harsha41-dev.github.io/algo-sorting-visualizer/) *(Add your deployed URL here)*

## Features

- **Multiple Sorting Algorithms**: 
  - Bubble Sort
  - Selection Sort
  - Insertion Sort
  - Merge Sort
  - Quick Sort

- **Interactive Controls**:
  - Algorithm selection
  - Adjustable animation speed (1x to 10x)
  - Customizable array size (10 to 200 elements)
  - Start, Pause, Resume, and Reset functionality
  - Generate new random arrays

- **Visual Features**:
  - Color-coded visualization:
    - Blue: Unsorted elements
    - Red: Elements being compared
    - Green: Elements being swapped
    - Purple: Sorted elements
  - Smooth animations and transitions
  - Responsive design for all screen sizes
  - Algorithm information display with time/space complexity

## 🛠️ Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Harsha41-dev/algo-sorting-visualizer.git
cd algo-sorting-visualizer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## How to Use

1. **Select an Algorithm**: Choose from the dropdown menu in the control panel
2. **Adjust Settings**: 
   - Use the speed slider to control animation speed
   - Use the array size slider to change the number of elements
3. **Generate Array**: Click "Generate New Array" to create a new random dataset
4. **Start Sorting**: Click "Start Sorting" to begin the visualization
5. **Control Playback**: Use Pause/Resume to control the animation
6. **Reset**: Click "Reset" to stop and return to the original array

## Algorithm Information

### Bubble Sort
- **Time Complexity**: O(n²)
- **Space Complexity**: O(1)
- **Description**: Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.

### Selection Sort
- **Time Complexity**: O(n²)
- **Space Complexity**: O(1)
- **Description**: Finds the minimum element and places it at the beginning, then repeats for the remaining unsorted portion.

### Insertion Sort
- **Time Complexity**: O(n²)
- **Space Complexity**: O(1)
- **Description**: Builds the sorted array one element at a time by inserting each element into its correct position.

### Merge Sort
- **Time Complexity**: O(n log n)
- **Space Complexity**: O(n)
- **Description**: Divides the array into halves, sorts them separately, and then merges the sorted halves.

### Quick Sort
- **Time Complexity**: O(n log n) average, O(n²) worst case
- **Space Complexity**: O(log n)
- **Description**: Picks a pivot element and partitions the array around it, then recursively sorts the partitions.

## Technologies Used

- **React**: Frontend framework
- **JavaScript ES6+**: Programming language
- **CSS3**: Styling and animations
- **HTML5**: Structure

## Project Structure

```
src/
├── components/
│   ├── SortingVisualizer.js    # Main visualization component
│   └── ControlPanel.js         # Control panel with buttons and settings
├── algorithms/
│   ├── bubbleSort.js          # Bubble sort implementation
│   ├── selectionSort.js       # Selection sort implementation
│   ├── insertionSort.js       # Insertion sort implementation
│   ├── mergeSort.js           # Merge sort implementation
│   └── quickSort.js           # Quick sort implementation
├── App.js                     # Main application component
├── App.css                    # Global styles
└── index.js                   # Application entry point
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by various sorting algorithm visualizations
- Built as an educational tool to help understand sorting algorithms
- Thanks to the React community for excellent documentation and resources

## 📧 Contact

Harsha41-dev - [GitHub Profile](https://github.com/Harsha41-dev)

Project Link: [https://github.com/Harsha41-dev/algo-sorting-visualizer](https://github.com/Harsha41-dev/algo-sorting-visualizer)
