import React from "react";
import { SandpackPreview, SandpackProvider } from "@codesandbox/sandpack-react";
import { useNavigate } from "react-router-dom";

function Cards({ Landing }) {
  const navigate = useNavigate();


  if (!Landing) {
    return <div>Loading...</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Landing.map((item) => {
        const files = {
          "/index.html": {
            code: `
<!DOCTYPE html>
<html>
  <head>
    <style>${item.response?.css || ""}</style>
  </head>
  <body>
    ${item.response?.html || "<h1>No UI Generated</h1>"}
    <script>${item.response?.js || ""}</script>
  </body>
</html>`,
          },
        };
        return (
          <div key={item._id}>
            <div
              onClick={() =>
                navigate(`/view-page/${item._id}`, {
                  state: { pageData: item },
                })
              }
              className="overflow-hidden rounded-lg border p-2 border-gray-300 "
            >
              <SandpackProvider template="static" files={files}>
                <SandpackPreview
                  showNavigator={false}
                  style={{ height: "300px" }}
                />
              </SandpackProvider>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Cards;
