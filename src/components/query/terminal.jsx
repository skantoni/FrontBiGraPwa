import React, { useState } from "react";

function LineEditor() {
  const [text, setText] = useState("");

  const lines = text.split("\n").length;

  return (
    <div className="editor-container">
      <div className="line-numbers">
        {Array.from({ length: lines }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck="false"
        placeholder="Seleccionar * da tabela users"
      />
    </div>
  );
}

export default LineEditor;
