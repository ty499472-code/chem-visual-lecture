// content/<name>.js を 難読化 → gzip → base64 にして content/<name>.pack に書き出す
// 使い方: NODE_PATH=<javascript-obfuscator のある node_modules> node tools/pack.cjs
const fs=require('fs'),zlib=require('zlib'),JO=require('javascript-obfuscator');
const dir=__dirname+'/../content/';
const names=fs.readdirSync(dir).filter(f=>/^[a-z]+\.js$/.test(f)&&!/\.obf\.js$/.test(f)).map(f=>f.replace(/\.js$/,''));
names.forEach(function(n){
  const src=fs.readFileSync(dir+n+'.js','utf8');
  const t=Date.now();
  const out=JO.obfuscate(src,{compact:true,simplify:true,identifierNamesGenerator:'hexadecimal',renameGlobals:false,stringArray:true,stringArrayThreshold:.8,stringArrayEncoding:['base64'],rotateStringArray:true,shuffleStringArray:true,stringArrayWrappersCount:1,splitStrings:false,controlFlowFlattening:false,deadCodeInjection:false,selfDefending:false,debugProtection:false,transformObjectKeys:false,unicodeEscapeSequence:false}).getObfuscatedCode();
  const gz=zlib.gzipSync(Buffer.from(out,'utf8'),{level:9}).toString('base64');
  fs.writeFileSync(dir+n+'.obf.js',out);
  fs.writeFileSync(dir+n+'.pack',gz);
  console.log(n,'元',src.length,'→難読化',out.length,'→pack',gz.length,'文字',(Date.now()-t)+'ms',gz.length>1000000?'  ※1MBを超えています':'');
});
