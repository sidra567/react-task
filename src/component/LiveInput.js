import { useState } from "react";

function LiveInput() {
  const [text, setText] = useState("");

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div>
      <input 
        type="text" 
        placeholder="Type something..." 
        onChange={handleChange} 
      />

      <h3>You typed: {text}</h3>
    </div>
  );
}

export default LiveInput;
