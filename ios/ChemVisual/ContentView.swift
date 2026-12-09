import SwiftUI

struct ContentView: View {
    @EnvironmentObject var store: Store
    @State private var showPaywall = false

    var body: some View {
        WebView(paid: store.purchased) { if !store.purchased { showPaywall = true } }
            .ignoresSafeArea(edges: .bottom)
            .sheet(isPresented: $showPaywall) { paywall.presentationDetents([.medium]) }
            .onChange(of: store.purchased) { _, p in if p { showPaywall = false } }
    }

    private var paywall: some View {
        VStack(spacing: 16) {
            Text("全回を解放").font(.title2.bold())
            Text("第1回は無料です。続きの全回と教材を、買い切りでずっと使えます。追加される回も含みます。")
                .multilineTextAlignment(.center).foregroundStyle(.secondary)
            Button {
                Task { await store.buy() }
            } label: {
                Text(store.product.map { "全回を購入  \($0.displayPrice)(買い切り)" } ?? "読み込み中…")
                    .frame(maxWidth: .infinity).padding(.vertical, 12)
            }
            .buttonStyle(.borderedProminent)
            .disabled(store.product == nil)
            Button("購入を復元") { Task { await store.restore() } }
            if !store.message.isEmpty { Text(store.message).font(.footnote).foregroundStyle(.secondary) }
            Button("閉じる") { showPaywall = false }.font(.footnote)
        }
        .padding(24)
    }
}
