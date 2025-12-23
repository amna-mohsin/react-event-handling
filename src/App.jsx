import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [displayText, setDisplayText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    setDisplayText("");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setDisplayText(text);
    setLoading(false);
  };

  return (
    <div className="container">
      <h2>Event Handling & Async Example</h2>

      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleClick}>Submit</button>

      {loading && <p className="loading">Loading...</p>}

      {!loading && displayText && (
        <p className="result">You typed: {displayText}</p>
      )}
    </div>
  );
}

export default App;
