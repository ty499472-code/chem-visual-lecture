# iOS版(Xcode)— 端末保存・買い切り・Firebase なし

構成: 教材を同梱した WKWebView(通信なし)+ StoreKit 2 の買い切り4商品(理論・無機・有機は各700円、3冊セット1,500円)。購入状態は Apple の購入情報(端末+Apple ID、再インストール後は「購入を復元」)で判定。ログイン・サーバーは不要。

## 手順
1. 教材を更新したら: `python3 build_bundle.py <pdf-lib.min.js のパス>`(web/public/index.html と web/content/*.pack から ChemVisual/Web/ を作る。pdf-lib は初回だけ `npm pack pdf-lib@1.17.1` で取得)
2. Mac で `brew install xcodegen`、`ios/` で `xcodegen` → `ChemVisual.xcodeproj`
3. `project.yml` の `DEVELOPMENT_TEAM` に Team ID を入れ、Xcode で実行(`Products.storekit` のテスト商品で、購入を端末なしで試せる)
4. App Store Connect: App 作成 → 「有料App契約」・銀行・税務 → アプリ内課金(非消耗型)ID `com.kagakubansyou.chemvisual.riron` / `.muki` / `.yuki` を各700円、`.all`(3冊セット)を1,500円で登録
5. TestFlight で確認 → 審査へ

## 注意
- 同梱する教材は約21MB(うち教材PDFが17MB)。ChemVisual/Web/ は生成物なので git には入れない運用でもよい
- 化学基礎の動画は無料。理論・無機・有機は、その本を買った人だけ(動画・挑戦問題・教材PDF)。化学基礎の教材PDFと挑戦問題は、どれか1冊を買えば使える。判定は build_bundle.py が index.html に差し込む(window.__OWNED に購入した本のIDが入る)
- 追加回は、その本の買い切りに含める方針(商品説明にも書く)
- Google Fonts は同梱していないので、オフラインでは代替フォントになる
- 教材PDFの透かしは固定文字(app@local)。個人メールの透かしは入らない
- Mac でのビルドは未確認(この環境は Linux のため)

## 他スレの更新を取り込む(教材が増えたとき)
`ios/` で `./update.sh`(main を取り込み、教材を作り直す)→ Xcode で ■ → ▶。`build_bundle.py` が index.html の関数名を探して差し込むので、Web版でその部分が変わると「assert」で止まる(そのときは知らせる)
