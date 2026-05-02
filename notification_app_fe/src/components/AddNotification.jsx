import { useState } from "react";

function AddNotification({ addNotification }) {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Enter notification"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={() => {
        addNotification(text);
        setText("");
      }}>
        Add
      </button>
    </div>
  );
}

export default AddNotification;