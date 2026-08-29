import Combine
import Foundation
import StoreKit

@MainActor
final class OrbitStore: ObservableObject {
    static let yearlyId = "com.anthonytaves.starlink.yearly"
    static let shared = OrbitStore()

    @Published private(set) var yearly: Product?
    @Published private(set) var subscribed = false

    private var updates: Task<Void, Never>?

    private init() {
        updates = Task { await listenForUpdates() }
        Task { await load() }
    }

    func load() async {
        do {
            let products = try await Product.products(for: [Self.yearlyId])
            yearly = products.first
            subscribed = await entitlementsContainYearly()
        } catch {
            yearly = nil
        }
    }

    func purchase() async {
        if yearly == nil { await load() }
        guard let yearly else { return }
        await buy(yearly)
    }

    func restore() async {
        try? await StoreKit.AppStore.sync()
        subscribed = await entitlementsContainYearly()
    }

    private func buy(_ product: Product) async {
        do {
            let result = try await product.purchase()
            switch result {
            case .success(let verification):
                if case .verified(let tx) = verification {
                    await tx.finish()
                    subscribed = true
                }
            case .userCancelled, .pending:
                break
            @unknown default:
                break
            }
        } catch {
            /* store unavailable */
        }
    }

    private func entitlementsContainYearly() async -> Bool {
        for await result in Transaction.currentEntitlements {
            if case .verified(let tx) = result, tx.productID == Self.yearlyId {
                return true
            }
        }
        return false
    }

    private func listenForUpdates() async {
        for await update in Transaction.updates {
            if case .verified(let tx) = update {
                await tx.finish()
            }
            subscribed = await entitlementsContainYearly()
        }
    }
}
