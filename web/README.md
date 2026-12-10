# Web版(購入者ログイン付き) 公開手順

## 仕組み
- `public/` : ログイン画面と動画の枠(誰でも見える部分)。中身は含まない
- `content/kiso.js` : 教材の中身(授業・用語・問題)。Firestore の `content/kiso` に登録し、**購入者だけ**が読める
- 購入者は Firestore の `members/{メールアドレス(小文字)}` に登録する

## 初回の準備(1回だけ)
1. Firebase コンソールでプロジェクトを作る
2. Firestore Database を作成(本番モード)
3. Authentication → Sign-in method → 「メールリンク(パスワードなしでログイン)」を有効にする
4. Authentication → Settings → 承認済みドメインに、公開するドメインを追加(`プロジェクト名.web.app` は最初から入っています)
5. プロジェクトの設定 → マイアプリ → ウェブアプリを追加し、表示された設定を `public/config.js` に貼る
6. パソコンに Node.js と Firebase CLI を入れる: `npm i -g firebase-tools` → `firebase login` → `firebase use --add`

## 公開
```
firebase deploy --only hosting,firestore:rules
```

## 教材の中身を登録(内容を更新するたびに)
1. Firebase コンソール → プロジェクトの設定 → サービスアカウント → 「新しい秘密鍵を生成」(JSON。**他人に渡さない・gitに入れない**)
2. `npm install` のあと
```
GOOGLE_APPLICATION_CREDENTIALS=./秘密鍵.json node seed.mjs
```

## 購入者を追加する(購入が入るたびに)
Firebase コンソール → Firestore → `members` コレクション → 「ドキュメントを追加」
- ドキュメントID: 購入者のメールアドレス(**すべて小文字**)
- フィールド: `active` (boolean) = true
利用を止めたいときは `active` を false にします。

## 注意
- 有機化学のタブの中身は、まだ枠(public/index.html)に入っています。販売する前に、中身も同じ方法で分ける予定です

## 教材PDFの登録(教材ページのダウンロード用)
- PDFは `/home/claude/kyozai`(原稿 `data.js`、作成 `node build.js`)で作り、`python3 build2.py` で `content/kyozai.pack` にまとまります
- 管理ページの「①-2 教材PDFを登録」で `kyozai.pack` を選んで登録(Firestore の `content/kz{回}_{番号}`。購入者だけ読めます)
- ダウンロード時に、ログイン中のメールアドレスが各ページへ透かしで入ります(pdf-lib をCDNから読み込み)


## 教材の中身を本ごとに分けて配信(2026-12-06〜)
- `content/kiso.pack` = 化学基礎の授業・問題・共通の道具(Firestore `content/kiso`)
- `content/riron.pack` = 理論化学の授業(`content/riron`)。ログイン後に裏で読み込み、理論化学タブを開くときに使う
- 1書類は約1MBまで。各 .pack は `node tools/pack.cjs` が出すサイズで確認(1MB超なら警告)
- 管理ページ「① 教材の中身を登録」で、.pack をまとめて選んで登録(ファイル名がそのまま書類名)
- `content/yuki.pack` = 有機化学(同様)。無機を別配信にするときは、build2.py の `PK` に追加し、content/ に <id>.js を出す
- 挑戦問題の動画は本ごとに分けて配信: 化学基礎分は kiso.js、理論・無機・有機の分は riron.js・muki.js・yuki.js の末尾(`kiso/chvid4.py` が差し込む。build3.py の後に必ず `bash /tmp/rb.sh` 相当= chvid4.py → mkprev.py を実行)
