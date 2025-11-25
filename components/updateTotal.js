const vscode = require('vscode'),
      ini = require("js-ini")

module.exports = vscode.commands.registerCommand("baidu-skin.updateTotal", () => {
  const editor = vscode.window.activeTextEditor;
  const document = editor.document;
  const { uri } = document
  const filePath = uri.fsPath;
  const filename = filePath.split(/[/\\]/).pop();

  const rules = new Map([
    [/cnd$/, {
      sectionName: 'CAND',
      keys: ['ICON', 'TIP']
    }],
    [/^(?!gen).*\.ini$/, {
      sectionName: 'PANEL',
      keys: ['KEY', 'TIP']
    }],
    [/^default\.css$/, {
      sectionName: 'GLOBAL',
      keys: ['STYLE']
    }],
  ])

  let flag = null

  for (const [rule, text] of rules) {
    if (rule.test(filename)) {
      flag = text
      break
    }
  }

  if (!flag) {
    vscode.window.showInformationMessage('不支持该文件')
    return
  }

  const config = ini.parse(document.getText(), { comment: '#' });
  const counter = flag.keys.map(() => 0)
 
  Object.keys(config).forEach(key => {
    for (const k of flag.keys) {
      if (!key.includes(k)) continue

      const i = flag.keys.indexOf(k)
      if (i > -1) {
        counter[i]++
      }
    }
  })

  // 判断是否需要更新
  const isChanged = flag.keys.every((k, i) => {
    const count = counter[i]
    const sectionName = flag.sectionName
    const countInConfig = config[sectionName][`${k}_NUM`]
    return count === countInConfig
  })
  if (isChanged) {
    vscode.window.showInformationMessage('不需要更新')
    return
  }

  // 更新统计
  flag.keys.forEach((k, i) => {
    config[flag.sectionName][`${k}_NUM`] = counter[i]
  })
  
  // 调整API更新，这样可以更新到未保存的文本
  const edit = new vscode.WorkspaceEdit()
  edit.replace(
    uri,
    new vscode.Range(
      document.positionAt(0),
      document.positionAt(document.getText().length)
    ),
    ini.stringify(config).replace(/^\s+/, "")
  )

  vscode.workspace.applyEdit(edit)
    .then(() => {
      vscode.window.showInformationMessage('更新成功')
    })
});
