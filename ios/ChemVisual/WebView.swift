import SwiftUI
import WebKit

/// 同梱した教材(Web/index.html)を端末内だけで表示する。通信は使わない。
struct WebView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let cfg = WKWebViewConfiguration()
        cfg.allowsInlineMediaPlayback = true
        let wv = WKWebView(frame: .zero, configuration: cfg)
        wv.isOpaque = false
        if let dir = Bundle.main.url(forResource: "Web", withExtension: nil) {
            wv.loadFileURL(dir.appendingPathComponent("index.html"), allowingReadAccessTo: dir)
        }
        return wv
    }
    func updateUIView(_ wv: WKWebView, context: Context) {}
}
