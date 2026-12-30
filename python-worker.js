const SKULPT_VERSION = "1.2.0";
const SKULPT_BASE = `https://cdn.jsdelivr.net/npm/skulpt@${SKULPT_VERSION}/dist/`;
let loaded = false;

try {
  importScripts(`${SKULPT_BASE}skulpt.min.js`, `${SKULPT_BASE}skulpt-stdlib.js`);
  loaded = true;
  self.postMessage({ type: "ready" });
} catch (error) {
  self.postMessage({ type: "init-error", error: error.message || String(error) });
}

function builtinRead(path) {
  const file = Sk.builtinFiles?.files?.[path];
  if (file === undefined) throw new Error(`Не найден модуль Python: ${path}`);
  return file;
}

self.onmessage = async event => {
  if (!loaded) {
    self.postMessage({ type: "result", error: "Интерпретатор Python ещё не загрузился. Перезагрузи приложение и попробуй снова." });
    return;
  }
  let output = "";
  try {
    Sk.configure({
      output: text => { output += text; },
      read: builtinRead,
      __future__: Sk.python3
    });
    await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody("<stdin>", false, event.data.code, true));
    self.postMessage({ type: "result", output });
  } catch (error) {
    self.postMessage({ type: "result", output, error: error.toString() });
  }
};
