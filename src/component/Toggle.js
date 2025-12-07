import { useState } from "react";
function Toggle() {
  const [isVisible, setIsVisible] = useState(false);

  const toggleParagraph = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <button onClick={toggleParagraph}>
        {isVisible ? "Hide Text" : "Show Text"}
      </button>

      {isVisible && (
        <p>This is a paragraph that can be shown or hidden!</p>
      )}
    </div>
  );
}

export default Toggle;
