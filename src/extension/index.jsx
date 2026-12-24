import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";
import App from "../App";
import "../index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="bottom-center"
      toastOptions={{
        duration: 2000,
        style: {
          background: "#FFFDF9",
          color: "#6B7AA1",
          border: "3px solid #A267AC",
          borderRadius: "14px",
          fontFamily: '"Pixelify Sans", sans-serif',
          boxShadow: "4px 4px 0 #DDB7F8",
          padding: "12px 16px",
        },
      }}
    />
  </React.StrictMode>
);