function insertText(editor, edit, text) {
  editor.selections.forEach(
    (selection, i) => {
      edit.insert(selection.active, text);
    }
  );
}

module.exports = {
  insertText
};
