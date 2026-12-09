import SwiftUI

struct ContentView: View {
    @EnvironmentObject var store: Store

    var body: some View {
        if store.purchased {
            WebView().ignoresSafeArea(edges: .bottom)
        } else {
            paywall
        }
    }

    private var paywall: some View {
        VStack(spacing: 16) {
            Spacer()
            Text("動画で見る参考書").font(.largeTitle.bold())
            Text("動く図で学ぶ化学。全回を買い切りで、ずっと使えます。")
                .multilineTextAlignment(.center).foregroundStyle(.secondary)
            Spacer()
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
        }
        .padding(24)
    }
}
