// node chx_defs.cjs file.js → トップレベルの関数宣言 [{n,s,e}] (ファイル内の位置)
const acorn=require('acorn'),fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8');
const ast=acorn.parse(src,{ecmaVersion:2020});const out=[];
ast.body.forEach(function(s){if(s.type==='FunctionDeclaration')out.push({n:s.id.name,s:s.start,e:s.end});});
console.log(JSON.stringify(out));
