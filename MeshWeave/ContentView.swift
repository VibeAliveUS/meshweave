import SwiftUI

struct ContentView: View {
    @Environment(\.horizontalSizeClass) private var hSize

    var body: some View {
        GeometryReader { geo in
            GlobeWebView(posture: Self.posture(geo, regular: hSize == .regular))
        }
        .ignoresSafeArea()
        .statusBarHidden(true)
        .persistentSystemOverlays(.hidden)
    }

    /// Duo posture for the page (`html[data-duo-posture]`): "open" (fully open, vertical fold inactive),
    /// "book" / "tabletop" (half open, fold active) or "single". Same rules as DuoKit's DuoPostureReader:
    /// the `.division` reserved region (iOS 27.1+), a centre-fold fallback for a wide regular-width view
    /// that reports nothing (the 27.1 simulator reports [] when fully open), and a DEBUG override
    /// `-DuoPostureOverride open|book|tabletop|single`.
    static func posture(_ geo: GeometryProxy, regular: Bool) -> String {
        #if DEBUG
        if let o = UserDefaults.standard.string(forKey: "DuoPostureOverride"),
           ["open", "book", "tabletop", "single"].contains(o) { return o }
        #endif
        let bounds = CGRect(origin: .zero, size: geo.size)
        var regions: [(frame: CGRect, active: Bool)] = []
        if #available(iOS 27.1, *) {
            regions = geo.reservedRegions(kind: .division, options: .includeInactive, layoutDirectionBehavior: .fixed)
                .map { ($0.frame, $0.isActive) }
        }
        if regions.isEmpty {
            return regular && geo.size.width >= 700 && geo.size.width > geo.size.height ? "open" : "single"
        }
        let minPane: CGFloat = 140
        for r in regions {
            let f = r.frame.intersection(bounds)
            guard !f.isNull, f.width > 0, f.height > 0 else { continue }
            if f.height >= f.width {
                guard f.minX - bounds.minX >= minPane, bounds.maxX - f.maxX >= minPane else { continue }
                return r.active ? "book" : "open"
            } else if r.active {
                guard f.minY - bounds.minY >= minPane, bounds.maxY - f.maxY >= minPane / 2 else { continue }
                return "tabletop"
            }
        }
        return "single"
    }
}

#Preview {
    ContentView()
        .preferredColorScheme(.dark)
}
