const vscode = require('vscode');
const { insertText } = require('./overlord_insertText'); // Импорт других модулей

function activate(context) {
  let disposable = vscode.commands.registerTextEditorCommand(
    'vs-code-overlord.insertText',
    (editor, edit, args) => insertText(editor, edit, args.text)
  );
  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};
