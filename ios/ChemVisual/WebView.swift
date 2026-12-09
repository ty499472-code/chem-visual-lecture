import SwiftUI
import WebKit

/// 同梱した教材(Web/index.html)を端末内だけで表示する。通信は使わない。
/// 購入前は「化学基礎 第1回」だけ開ける。ほかを開こうとすると onPaywall が呼ばれる。
struct WebView: UIViewRepresentable {
    let paid: Bool
    let onPaywall: () -> Void

    func makeCoordinator() -> Coordinator { Coordinator(onPaywall) }

    func makeUIView(context: Context) -> WKWebView {
        let cfg = WKWebViewConfiguration()
        cfg.allowsInlineMediaPlayback = true
        cfg.userContentController.add(context.coordinator, name: "paywall")
        cfg.userContentController.addUserScript(WKUserScript(
            source: "window.__PAID = \(paid);", injectionTime: .atDocumentStart, forMainFrameOnly: true))
        let wv = WKWebView(frame: .zero, configuration: cfg)
        wv.isOpaque = false
        if let dir = Bundle.main.url(forResource: "Web", withExtension: nil) {
            wv.loadFileURL(dir.appendingPathComponent("index.html"), allowingReadAccessTo: dir)
        }
        return wv
    }

    func updateUIView(_ wv: WKWebView, context: Context) {
        context.coordinator.onPaywall = onPaywall
        wv.evaluateJavaScript("window.__PAID = \(paid);")
    }

    final class Coordinator: NSObject, WKScriptMessageHandler {
        var onPaywall: () -> Void
        init(_ f: @escaping () -> Void) { onPaywall = f }
        func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
            DispatchQueue.main.async { self.onPaywall() }
        }
    }
}
