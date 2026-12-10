// 使い方: node chx_names.cjs file.js  → 関数本体のトップレベルで宣言された名前を JSON で出す
// mode "iife": ファイル全体が (function(){ ... })(); のとき、その中身のトップレベル。mode "body": ファイルの中身をそのまま関数本体とみなす
const acorn=require('acorn'),fs=require('fs');
const [,, file, mode]=process.argv;let src=fs.readFileSync(file,'utf8');
if(mode==='body')src='(function(){\n'+src+'\n})();';
const ast=acorn.parse(src,{ecmaVersion:2020,allowReturnOutsideFunction:true});
let body=null;for(const st of ast.body){if(st.type==='ExpressionStatement'&&st.expression.type==='CallExpression'&&st.expression.callee.type==='FunctionExpression'){body=st.expression.callee.body.body;break;}}
const names=new Set();
(body||[]).forEach(function(s){if(s.type==='FunctionDeclaration')names.add(s.id.name);if(s.type==='VariableDeclaration')s.declarations.forEach(function(d){if(d.id.type==='Identifier')names.add(d.id.name);});});
console.log(JSON.stringify([...names]));
