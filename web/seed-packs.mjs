// content/*.pack を Firestore の content/<名前> に登録する(管理ページと同じ形式)
// 使い方: GOOGLE_APPLICATION_CREDENTIALS=./秘密鍵.json node seed-packs.mjs kiso riron
import { readFileSync } from "node:fs";
import admin from "firebase-admin";
admin.initializeApp();
const names = process.argv.slice(2);
if (!names.length) { console.log("使い方: node seed-packs.mjs kiso riron"); process.exit(1); }
for (const n of names) {
  const pack = readFileSync(new URL(`./content/${n}.pack`, import.meta.url), "utf8");
  await admin.firestore().doc(`content/${n}`).set({ pack, updated: new Date().toISOString() });
  console.log("登録しました:", n, pack.length, "文字");
}
