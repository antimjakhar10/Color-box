import { useState } from "react";

function App() {
  const [color, setColor] = useState("#3498db");

  const generateColor = () => {
    const randomColor =
      "#" + Math.floor(Math.random() * 16777215).toString(16);
    setColor(randomColor);
  };

  return (
    <div className="container">
      <h1>🎨 Color Box</h1>

      <div
        className="color-box"
        style={{ backgroundColor: color }}
      ></div>

      <p className="color-code">{color}</p>

      {/* Color Picker */}
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        className="color-picker"
      />

      <button onClick={generateColor}>
        Random Color
      </button>
    </div>
  );
}

export default App;
