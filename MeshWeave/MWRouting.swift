import CoreGraphics

/// Hinge (Nov 26 2026): the one place that decides what the native shell tells the page about the
/// window: which device family it is on, the Duo posture, and where the physical crease is.
/// Pure (CoreGraphics only) so `Tools/hinge/run-routing-tests.sh` can test it without the app.
/// The page (src/routing.ts) turns these into a layout family; no view compares raw widths itself.
enum MWRouting {
    enum Idiom: Equatable, Sendable { case phone, pad, other }

    /// Device family sent to the page as `html[data-mw-device]`.
    enum Device: String, Equatable, Sendable { case phone, duo, pad }

    /// A `.division` reserved region (iOS 27.1+), in window coordinates.
    struct Region: Equatable, Sendable {
        var frame: CGRect
        var active: Bool
    }

    /// Posture + crease sent to the page (`html[data-duo-posture]`, `html[data-duo-fold]`).
    struct Posture: Equatable, Sendable {
        /// "open" (fully open, crease inactive), "book" (partly open, vertical crease),
        /// "tabletop" (partly open, horizontal crease) or "single".
        var name: String
        /// The physical crease band in window points, or nil when there is none.
        var fold: CGRect?
        static let single = Posture(name: "single", fold: nil)
    }

    // MARK: Frozen thresholds
    /// Short side at or above this on a phone idiom = the Duo (no iPhone is this wide).
    static let duoShortSide: CGFloat = 500
    /// A landscape window at least this wide can hold two halves (Duo inner, iPad landscape).
    static let splitMinWidth: CGFloat = 700
    /// Minimum pane on each side of a vertical fold.
    static let minPaneVertical: CGFloat = 140
    /// Minimum pane above AND below a horizontal fold (Hinge AC-FOLD-03; was 140 above / 70 below).
    static let minPaneHorizontal: CGFloat = 160
    /// Width of the Duo's physical crease (fallback fold only).
    static let creaseWidth: CGFloat = 40

    /// True on the iPhone Duo hardware or its simulator.
    static func isDuoDevice(idiom: Idiom, screenShortSide: CGFloat, modelID: String) -> Bool {
        let id = modelID.lowercased()
        if id.contains("duo") || id.contains("iphone19,4") { return true }
        return idiom == .phone && screenShortSide >= duoShortSide
    }

    static func device(idiom: Idiom, isDuo: Bool) -> Device {
        if idiom == .pad { return .pad }
        return isDuo ? .duo : .phone
    }

    /// Posture from the reserved `.division` regions plus the measured window.
    /// Only the Duo ever gets a fold: an iPad or a plain iPhone is always "single" (never an invented hinge;
    /// before Nov 26 a regular-width landscape iPad or iPhone Pro Max got a fake centre fold).
    static func posture(size: CGSize, regions: [Region], device: Device, regular: Bool) -> Posture {
        guard device == .duo else { return .single }
        let bounds = CGRect(origin: .zero, size: size)
        if regions.isEmpty {
            // The 27.1 simulator reports [] when fully open: a centre crease, Duo only.
            guard regular, size.width >= splitMinWidth, size.width > size.height else { return .single }
            let x = (size.width / 2 - creaseWidth / 2)
            return Posture(name: "open", fold: CGRect(x: x, y: 0, width: creaseWidth, height: size.height))
        }
        for r in regions {
            let f = r.frame.intersection(bounds)
            guard !f.isNull, f.width > 0, f.height > 0 else { continue }
            if f.height >= f.width {
                guard verticalFoldValid(leading: f.minX - bounds.minX, trailing: bounds.maxX - f.maxX) else { continue }
                return Posture(name: r.active ? "book" : "open", fold: f)
            } else {
                guard horizontalFoldValid(above: f.minY - bounds.minY, below: bounds.maxY - f.maxY) else { continue }
                // Fully open held upright: the crease is still there (inactive), so the page keeps controls off it.
                return Posture(name: r.active ? "tabletop" : "open", fold: f)
            }
        }
        return .single
    }

    static func horizontalFoldValid(above: CGFloat, below: CGFloat) -> Bool {
        above >= minPaneHorizontal && below >= minPaneHorizontal
    }
    static func verticalFoldValid(leading: CGFloat, trailing: CGFloat) -> Bool {
        leading >= minPaneVertical && trailing >= minPaneVertical
    }

    /// `html[data-duo-fold]` value: "x,y,w,h" in points, or "" for none.
    static func foldAttribute(_ fold: CGRect?) -> String {
        guard let f = fold else { return "" }
        func n(_ v: CGFloat) -> String { let r = (v * 10).rounded() / 10; return r == r.rounded() ? String(Int(r)) : String(Double(r)) }
        return [f.minX, f.minY, f.width, f.height].map(n).joined(separator: ",")
    }
}
