import StoreKit

/// 買い切り(非消耗型)1商品。章ごとに増やすときは productIDs に追加する。
@MainActor
final class Store: ObservableObject {
    static let productIDs = ["com.kagakubansyou.chemvisual.full"]

    @Published var product: Product?
    @Published var purchased = false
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
        do { product = try await Product.products(for: Self.productIDs).first } catch { message = "商品を取得できません" }
        await refreshEntitlements()
    }

    func refreshEntitlements() async {
        for await result in Transaction.currentEntitlements {
            if case .verified(let t) = result, Self.productIDs.contains(t.productID), t.revocationDate == nil {
                purchased = true
            }
        }
    }

    func buy() async {
        guard let product else { return }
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
        if !purchased { message = "復元できる購入がありません" }
    }

    private func handle(_ r: VerificationResult<Transaction>) async {
        guard case .verified(let t) = r else { message = "購入を確認できません"; return }
        purchased = true
        await t.finish()
    }
}
