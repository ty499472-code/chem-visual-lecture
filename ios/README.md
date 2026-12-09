# iOS版(Xcode)— 端末保存・買い切り・Firebase なし

構成: 教材を同梱した WKWebView(通信なし)+ StoreKit 2 の買い切り1商品。購入状態は Apple の購入情報(端末+Apple ID、再インストール後は「購入を復元」)で判定。ログイン・サーバーは不要。

## 手順
1. 教材を更新したら: `python3 build_bundle.py <pdf-lib.min.js のパス>`(web/public/index.html と web/content/*.pack から ChemVisual/Web/ を作る。pdf-lib は初回だけ `npm pack pdf-lib@1.17.1` で取得)
2. Mac で `brew install xcodegen`、`ios/` で `xcodegen` → `ChemVisual.xcodeproj`
3. `project.yml` の `DEVELOPMENT_TEAM` に Team ID を入れ、Xcode で実行(`Products.storekit` のテスト商品で、購入を端末なしで試せる)
4. App Store Connect: App 作成 → 「有料App契約」・銀行・税務 → アプリ内課金(非消耗型)ID `com.kagakubansyou.chemvisual.full`、価格を設定(Products.storekit の 1,500円はダミー)
5. TestFlight で確認 → 審査へ

## 注意
- 同梱する教材は約21MB(うち教材PDFが17MB)。ChemVisual/Web/ は生成物なので git には入れない運用でもよい
- 無料は「化学基礎 第1回」だけ。ほかの回・教材PDF・挑戦問題を開くと購入画面(シート)が出る。判定は build_bundle.py が index.html に差し込む(購入前の許可回を変えるなら openPage の条件を直す)
- 追加回は買い切りに含める方針(商品説明にも書く)
- Google Fonts は同梱していないので、オフラインでは代替フォントになる
- 教材PDFの透かしは固定文字(app@local)。個人メールの透かしは入らない
- Mac でのビルドは未確認(この環境は Linux のため)
