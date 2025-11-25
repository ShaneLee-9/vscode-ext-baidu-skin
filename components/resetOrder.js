const vscode = require("vscode");

module.exports = vscode.commands.registerCommand(
  "baidu-skin.resetOrder",
  async () => {
    const editor = vscode.window.activeTextEditor;
    const document = editor.document;
    const config = document.getText();

    const edit = new vscode.WorkspaceEdit();
    const fullRange = new vscode.Range(
      document.positionAt(0),
      document.positionAt(config.length)
    );

    const keyName = await vscode.window.showInputBox({
      prompt: "请输入要重排的类型名称，如：KEY",
    });

    const reg = new RegExp(`${keyName}(\\d+)`, "g");
    let order = 1;
    const result = config.replace(reg, (_, p1) => {
      return keyName + order++;
    });

    edit.replace(document.uri, fullRange, result);

    // 应用编辑，这样未保存的修改仍然生效
    await vscode.workspace.applyEdit(edit);
  }
);
