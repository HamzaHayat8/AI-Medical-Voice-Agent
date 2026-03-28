import { Button } from "../../components/common/button";
import {
  Sandpack,
  SandpackPreview,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import { MoveLeftIcon } from "lucide-react";
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ViewPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const item = location.state?.pageData;

  if (!item)
    return (
      <p>
        No data found. <button onClick={() => navigate("/")}>Go Back</button>
      </p>
    );

  const files = {
    "/index.html": {
      code: `
<!DOCTYPE html>
<html>
  <head>
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    ${item.response.html || "<h1>No UI Generated</h1>"}
    <script src="./script.js"></script>
  </body>
</html>
      `,
    },

    "/styles.css": {
      code: item.response.css || "",
    },

    "/script.js": {
      code: item.response.js || "",
    },
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flex: 1,
        flexDirection: "column",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          zIndex: 1,
          top: "10px",
          left: "10px",
        }}
      >
        <div
          className=" w-11 h-11 flex items-center justify-center cursor-pointer transform hover:scale-110 bg-white rounded-full"
          onClick={() => navigate(-1)}
        >
          <MoveLeftIcon />
        </div>
      </div>

      <div className="flex-1">
        <Sandpack
          template="static"
          files={files}
          theme="dark"
          options={{
            autorun: true,
            recompileMode: "immediate",
            editorHeight: "600px",
            showNavigator: true,
            showTabs: true,
            showLineNumbers: true,
            wrapContent: true,
            showFileTree: true,
          }}
        />
      </div>
    </div>
  );
}

export default ViewPage;
