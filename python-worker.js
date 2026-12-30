const PYODIDE_VERSION = "v314.0.8";
const PYODIDE_INDEX = `https://cdn.jsdelivr.net/pyodide/${PYODIDE_VERSION}/full/`;
let pyodide = null;

async function initialize() {
  importScripts(`${PYODIDE_INDEX}pyodide.js`);
  pyodide = await loadPyodide({ indexURL: PYODIDE_INDEX });
  self.postMessage({ type: "ready" });
}

initialize().catch(error => {
  self.postMessage({ type: "init-error", error: error.message || String(error) });
});

self.onmessage = async event => {
  if (!pyodide) {
    self.postMessage({ type: "result", error: "Среда Python ещё загружается. Попробуй снова через несколько секунд." });
    return;
  }
  let output = "";
  pyodide.setStdout({ batched: text => { output += text + "\n"; } });
  pyodide.setStderr({ batched: text => { output += text + "\n"; } });
  try {
    pyodide.runPython(event.data.code);
    self.postMessage({ type: "result", output });
  } catch (error) {
    self.postMessage({ type: "result", output, error: error.message || String(error) });
  }
};
