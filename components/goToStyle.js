const vscode = require("vscode"),
      fs     = require("fs"),
      path   = require("path");

module.exports = vscode.commands.registerCommand('baidu-skin.gotoStyle', async () => {
    const editor = vscode.window.activeTextEditor;
    const selection = editor.selection;
    const styleOrder = editor?.document.getText(selection);
    const workspaceFolders = vscode.workspace.workspaceFolders;
    const defaultCssPath = path.join(workspaceFolders[0].uri.fsPath, 'skin/res/default.css');
    const lines = fs.readFileSync(defaultCssPath, 'utf8').split('\r\n');
    let lineNo = 1;
    while (lineNo) {
        if (lines[lineNo] === `[STYLE${styleOrder}]`) {
            break;
        } else {
            lineNo++;
        }
    }

    // 打开 default.css 并跳转到对应行
    const fileUri = vscode.Uri.file(defaultCssPath);
    const doc = await vscode.workspace.openTextDocument(fileUri);
    const editor2 = await vscode.window.showTextDocument(doc);
    const pos = new vscode.Position(lineNo, 0);
    editor2.selection = new vscode.Selection(pos, pos);
    editor2.revealRange(new vscode.Range(pos, pos), vscode.TextEditorRevealType.InCenter);
});