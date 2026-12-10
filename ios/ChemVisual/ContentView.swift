import SwiftUI

struct ContentView: View {
    @EnvironmentObject var store: Store
    @State private var showPaywall = false
    @State private var lockedBook = ""

    var body: some View {
        WebView(owned: Array(store.owned).sorted()) { book in
            lockedBook = book
            showPaywall = true
        }
        .ignoresSafeArea(edges: .bottom)
        .sheet(isPresented: $showPaywall) { paywall.presentationDetents([.medium, .large]) }
    }

    private var paywall: some View {
        VStack(spacing: 14) {
            Text("本を購入").font(.title2.bold())
            Text(lockedBook == "kiso" || lockedBook.isEmpty
                 ? "化学基礎の動画は無料です。教材PDFと挑戦問題は、いずれか1冊の購入で使えます。"
                 : "この本の動画・教材・挑戦問題は購入後に使えます。買い切りで、追加される回も含みます。")
                .multilineTextAlignment(.center).foregroundStyle(.secondary).font(.subheadline)
            ForEach(Store.items) { item in
                HStack {
                    Text(item.name).font(.headline).fixedSize(horizontal: false, vertical: true)
                    Spacer()
                    if item.books.allSatisfy { store.owned.contains($0) } {
                        Label("購入済み", systemImage: "checkmark.circle.fill").foregroundStyle(.green)
                    } else {
                        Button(store.products[item.id]?.displayPrice ?? "…") { Task { await store.buy(item) } }
                            .buttonStyle(.borderedProminent)
                            .disabled(store.products[item.id] == nil)
                    }
                }
                .padding(.vertical, 4)
            }
            Button("購入を復元") { Task { await store.restore() } }
            if !store.message.isEmpty { Text(store.message).font(.footnote).foregroundStyle(.secondary) }
            Button("閉じる") { showPaywall = false }.font(.footnote)
        }
        .padding(24)
    }
}
