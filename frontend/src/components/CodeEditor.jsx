import React, { useState } from 'react';
import Editor from '@monaco-editor/react';

function CodeEditor({ initialCode = '', onChange }) {
  const [code, setCode] = useState(initialCode);

  const handleChange = (value) => {
    setCode(value);
    onChange?.(value);
  };

  return (
    <div className="w-full h-96 border border-gray-600 rounded">
      <Editor
        height="100%"
        defaultLanguage="lua"
        value={code}
        onChange={handleChange}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          tabSize: 2
        }}
      />
    </div>
  );
}

export default CodeEditor;