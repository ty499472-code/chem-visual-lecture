import StoreKit

/// 理論・無機・有機を、1冊ずつ700円、3冊セット1,500円の買い切り(非消耗型)。化学基礎の動画は無料。
@MainActor
final class Store: ObservableObject {
    struct Item: Identifiable {
        let id: String      // 商品ID
        let books: [String] // 解放される本(教材側のID)
        let name: String
    }
    static let items = [
        Item(id: "com.kagakubansyou.chemvisual.riron", books: ["riron"], name: "理論化学"),
        Item(id: "com.kagakubansyou.chemvisual.muki", books: ["muki"], name: "無機化学"),
        Item(id: "com.kagakubansyou.chemvisual.yuki", books: ["yuki"], name: "有機化学"),
        Item(id: "com.kagakubansyou.chemvisual.all", books: ["riron", "muki", "yuki"], name: "3冊セット(理論・無機・有機)"),
    ]

    @Published var products: [String: Product] = [:]
    @Published var owned: Set<String> = []      // 購入済みの本のID
    @Published var message = ""

    private var updates: Task<Void, Never>?

    init() {
        updates = Task { [weak self] in
            for await result in Transaction.updates { await self?.handle(result) }
        }
        Task { await load() }
    }
    deinit { updates?.cancel() }

    func load() async {
        do {
            let list = try await Product.products(for: Self.items.map(\.id))
            products = Dictionary(uniqueKeysWithValues: list.map { ($0.id, $0) })
        } catch { message = "商品を取得できません" }
        await refreshEntitlements()
    }

    func refreshEntitlements() async {
        var now: Set<String> = []
        for await result in Transaction.currentEntitlements {
            if case .verified(let t) = result, t.revocationDate == nil,
               let item = Self.items.first(where: { $0.id == t.productID }) { now.formUnion(item.books) }
        }
        owned = now
    }

    func buy(_ item: Item) async {
        guard let product = products[item.id] else { return }
        do {
            switch try await product.purchase() {
            case .success(let r): await handle(r)
            case .pending: message = "承認待ちです"
            default: break
            }
        } catch { message = "購入できませんでした" }
    }

    func restore() async {
        try? await AppStore.sync()
        await refreshEntitlements()
        if owned.isEmpty { message = "復元できる購入がありません" }
    }

    private func handle(_ r: VerificationResult<Transaction>) async {
        guard case .verified(let t) = r else { message = "購入を確認できません"; return }
        if let item = Self.items.first(where: { $0.id == t.productID }) { owned.formUnion(item.books) }
        await t.finish()
    }
}
