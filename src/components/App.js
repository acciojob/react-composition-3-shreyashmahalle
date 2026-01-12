import React from "react";
import Tooltip from "./Tooltip";

function App() {
  return (
    <div style={{ padding: "50px" }}>
      <Tooltip text="This is a tooltip for heading">
        <h2>Hover over this heading</h2>
      </Tooltip>

      <br />

      <Tooltip text="This is a tooltip for paragraph">
        <p>Hover over this paragraph</p>
      </Tooltip>

      <br />

      <Tooltip text="This is a tooltip for button">
        <button>Hover me</button>
      </Tooltip>
    </div>
  );
}

export default App;
