import SwiftUI
import UIKit

struct ContentView: View {
    @Environment(\.horizontalSizeClass) private var hSize

    var body: some View {
        GeometryReader { geo in
            GlobeWebView(shell: Self.shell(geo, regular: hSize == .regular))
        }
        .ignoresSafeArea()
        .statusBarHidden(true)
        .persistentSystemOverlays(.hidden)
    }

    /// What the page is told about the window (`html[data-mw-device]`, `[data-duo-posture]`, `[data-duo-fold]`,
    /// `[data-mw-regular]`). All decisions live in `MWRouting` (native) and src/routing.ts (page):
    /// the `.division` reserved region (iOS 27.1+), a centre crease only on the Duo when the 27.1 simulator
    /// reports nothing, never a hinge on an iPad or iPhone, and a DEBUG override
    /// `-DuoPostureOverride open|book|tabletop|single`.
    static func shell(_ geo: GeometryProxy, regular: Bool) -> MWShell {
        let size = geo.size
        let idiom: MWRouting.Idiom = switch UIDevice.current.userInterfaceIdiom {
        case .phone: .phone
        case .pad: .pad
        default: .other
        }
        let isDuo = MWRouting.isDuoDevice(idiom: idiom, screenShortSide: min(size.width, size.height), modelID: Self.modelID)
        let device = MWRouting.device(idiom: idiom, isDuo: isDuo)
        var regions: [MWRouting.Region] = []
        if #available(iOS 27.1, *) {
            regions = geo.reservedRegions(kind: .division, options: .includeInactive, layoutDirectionBehavior: .fixed)
                .map { MWRouting.Region(frame: $0.frame, active: $0.isActive) }
        }
        var posture = MWRouting.posture(size: size, regions: regions, device: device, regular: regular)
        #if DEBUG
        if let o = UserDefaults.standard.string(forKey: "DuoPostureOverride"),
           ["open", "book", "tabletop", "single"].contains(o) { posture.name = o }
        #endif
        return MWShell(device: device.rawValue, posture: posture.name, fold: MWRouting.foldAttribute(posture.fold), regular: regular)
    }

    private static let modelID: String = {
        if let sim = ProcessInfo.processInfo.environment["SIMULATOR_MODEL_IDENTIFIER"] { return sim }
        var info = utsname()
        uname(&info)
        return withUnsafeBytes(of: &info.machine) { String(decoding: $0.prefix { $0 != 0 }, as: UTF8.self) }
    }()
}

/// The native facts mirrored into the page.
struct MWShell: Equatable {
    var device = "phone"
    var posture = "single"
    var fold = ""
    var regular = false

    var js: String {
        "(function(h){h.dataset.mwDevice='\(device)';h.dataset.duoPosture='\(posture)';h.dataset.duoFold='\(fold)';h.dataset.mwRegular='\(regular ? 1 : 0)';})(document.documentElement);"
    }
}

#Preview {
    ContentView()
        .preferredColorScheme(.dark)
}
