import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { crx } from "@crxjs/vite-plugin";
import manifest from "./src/extension/manifest";

// jsPDF contains a link to a script on another website. StudyBuddy never uses it,
// but the Chrome Web Store rejects extensions that contain one, so remove it.
const removeRemoteScript = {
  name: "remove-remote-script",
  renderChunk(code) {
    return code.replaceAll(
      "https://cdnjs.cloudflare.com/ajax/libs/pdfobject/2.1.1/pdfobject.min.js",
      ""
    );
  },
};

export default defineConfig({
  plugins: [
    react(),
    crx({ manifest }),
    removeRemoteScript,
  ],
});