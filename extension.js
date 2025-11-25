/**
 * @param {import("vscode").ExtensionContext} context
 */
function activate(context) {
	context.subscriptions.push(require("./components/updateTotal"));
	context.subscriptions.push(require("./components/genTil"));
	context.subscriptions.push(require("./components/goToStyle"));
	context.subscriptions.push(require("./components/resetOrder"));
}

// This method is called when your extension is deactivated
function deactivate() {}

module.exports = {
	activate,
	deactivate
}
