const vscode = require("vscode"),
      path = require("path"),
      fs = require("fs"),
      ini = require("js-ini");

module.exports = vscode.commands.registerCommand("baidu-skin.genTil", async () => {
  const editor = vscode.window.activeTextEditor;
  const document = editor.document;
  const tilName = await vscode.window.showInputBox({
    prompt: "请输入切片名称",
  });
  const startOrder = await vscode.window.showInputBox({
    prompt: "请输入起始样式序号",
  });
  const dirname = path.dirname(document.uri.fsPath);
  const tilFile = fs.readFileSync(path.join(dirname, tilName + ".til"), "utf8");
  const tilConf = ini.parse(tilFile);
  const tilCount = Object.keys(tilConf).filter((k) =>
    k.startsWith("IMG")
  ).length;

  const newStyle = {};

  for (let i = 0; i < tilCount; i++) {
    newStyle[`STYLE${i + Number(startOrder)}`] = {
      NM_IMG: `${tilName},${i + 1}`,
      HL_IMG: `${tilName},${i + 1}`,
    };
  }

  editor?.edit((builder) => {
    builder.insert(editor.selection.active, ini.stringify(newStyle));
  });

  console.log(newStyle);
  console.log(ini.stringify(newStyle));
});
