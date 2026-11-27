// 教材の中身(content/kiso.js)を Firestore の content/kiso に登録する
// 使い方: GOOGLE_APPLICATION_CREDENTIALS=サービスアカウントのJSON node seed.mjs
import { readFileSync } from "node:fs";
import admin from "firebase-admin";
admin.initializeApp();
const code = readFileSync(new URL("./content/kiso.js", import.meta.url), "utf8");
await admin.firestore().doc("content/kiso").set({ code, updated: new Date().toISOString() });
console.log("登録しました:", code.length, "文字");
