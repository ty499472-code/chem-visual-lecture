// content/kiso.js を 難読化 → gzip → base64 にして content/kiso.pack に書き出す
// 使い方: NODE_PATH=<javascript-obfuscator のある node_modules> node tools/pack.js
const fs=require('fs'),zlib=require('zlib'),JO=require('javascript-obfuscator');
const src=fs.readFileSync(__dirname+'/../content/kiso.js','utf8');
const t=Date.now();
const out=JO.obfuscate(src,{compact:true,simplify:true,identifierNamesGenerator:'hexadecimal',renameGlobals:false,stringArray:true,stringArrayThreshold:.8,stringArrayEncoding:['base64'],rotateStringArray:true,shuffleStringArray:true,stringArrayWrappersCount:1,splitStrings:false,controlFlowFlattening:false,deadCodeInjection:false,selfDefending:false,debugProtection:false,transformObjectKeys:false,unicodeEscapeSequence:false}).getObfuscatedCode();
const gz=zlib.gzipSync(Buffer.from(out,'utf8'),{level:9}).toString('base64');
fs.writeFileSync(__dirname+'/../content/kiso.obf.js',out);
fs.writeFileSync(__dirname+'/../content/kiso.pack',gz);
console.log('元',src.length,'→難読化',out.length,'→pack',gz.length,'文字',(Date.now()-t)+'ms');
