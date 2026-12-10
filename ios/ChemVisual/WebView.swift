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
        cfg.userContentController.add(context.coordinator, name: "log")
        let js = """
        window.__PAID = \(paid);
        window.addEventListener('error', function(e){ try{ webkit.messageHandlers.log.postMessage('JSERR ' + e.message + ' @' + (e.filename||'') + ':' + e.lineno); }catch(x){} });
        window.addEventListener('unhandledrejection', function(e){ try{ webkit.messageHandlers.log.postMessage('PROMISE ' + (e.reason && e.reason.message || e.reason)); }catch(x){} });
        """
        cfg.userContentController.addUserScript(WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        let wv = WKWebView(frame: .zero, configuration: cfg)
        wv.navigationDelegate = context.coordinator
        wv.isInspectable = true
        if let dir = Bundle.main.url(forResource: "Web", withExtension: nil) {
            print("[Web] loading", dir.path)
            wv.loadFileURL(dir.appendingPathComponent("index.html"), allowingReadAccessTo: dir)
        } else {
            print("[Web] Web folder NOT FOUND in bundle")
        }
        return wv
    }

    func updateUIView(_ wv: WKWebView, context: Context) {
        context.coordinator.onPaywall = onPaywall
        wv.evaluateJavaScript("window.__PAID = \(paid);")
    }

    final class Coordinator: NSObject, WKScriptMessageHandler, WKNavigationDelegate {
        var onPaywall: () -> Void
        init(_ f: @escaping () -> Void) { onPaywall = f }

        func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
            if m.name == "log" { print("[Web]", m.body); return }
            DispatchQueue.main.async { self.onPaywall() }
        }
        func webView(_ w: WKWebView, didFinish n: WKNavigation!) {
            print("[Web] didFinish")
            DispatchQueue.main.asyncAfter(deadline: .now() + 3) {
                w.evaluateJavaScript("document.body ? document.body.innerText.length : -1") { r, e in
                    print("[Web] text length after 3s:", r ?? "nil", e?.localizedDescription ?? "")
                }
            }
        }
        func webView(_ w: WKWebView, didFail n: WKNavigation!, withError e: Error) { print("[Web] didFail", e.localizedDescription) }
        func webView(_ w: WKWebView, didFailProvisionalNavigation n: WKNavigation!, withError e: Error) { print("[Web] didFailProvisional", e.localizedDescription) }
        func webViewWebContentProcessDidTerminate(_ w: WKWebView) { print("[Web] content process terminated") }
    }
}
