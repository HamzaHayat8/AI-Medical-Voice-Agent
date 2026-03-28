import React from "react";
import { useSelector } from "react-redux";
import { Sandpack } from "@codesandbox/sandpack-react";

function CenterArea() {
  const get = useSelector((state) => state.prompt.prompt);

  const files = {
    "/index.html": {
      code: `
<!DOCTYPE html>
<html>
  <head>
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    ${get?.response?.html || "<h1>No UI Generated</h1>"}
    <script src="./script.js"></script>
  </body>
</html>
      `,
    },

    "/styles.css": {
      code: get?.response?.css || "",
    },

    "/script.js": {
      code: get?.response?.js || "",
    },
  };

  return (
    <main className="flex-1 flex flex-col">
      {/* Header */}
      <div className="border-b border-slate-700 px-6 py-4">
        <h2 className="text-lg font-semibold text-slate-200">
          AI Generated UI
        </h2>
      </div>

      {/* Sandpack Preview */}
      <div className="flex-1 overflow-y-auto">
        <Sandpack
          template="static"
          files={files}
          theme="dark"
          options={{
            autorun: true,
            recompileMode: "immediate",
            editorHeight: "560px",
            showNavigator: true,
            showTabs: true,
            showLineNumbers: true,
            wrapContent: true,
            showFileTree: true,
          }}
        />
      </div>
    </main>
  );
}

export default CenterArea;
