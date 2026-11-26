import CoreGraphics
import Foundation

// Hinge routing tests for MeshWeave's native shell (MWRouting). Run: Tools/hinge/run-routing-tests.sh
var passed = 0, failed = 0
func check(_ name: String, _ cond: Bool) {
    if cond { passed += 1 } else { failed += 1; print("FAIL  \(name)") }
}
typealias R = MWRouting
let crease = (x: CGFloat(455.5), w: CGFloat(40))
func vFold(_ h: CGFloat, active: Bool) -> R.Region { .init(frame: CGRect(x: crease.x, y: 0, width: crease.w, height: h), active: active) }
func hFold(_ w: CGFloat, active: Bool) -> R.Region { .init(frame: CGRect(x: 0, y: crease.x, width: w, height: crease.w), active: active) }

// Device family
check("Duo model id", R.isDuoDevice(idiom: .phone, screenShortSide: 466, modelID: "iPhone19,4"))
check("Duo by name", R.isDuoDevice(idiom: .phone, screenShortSide: 0, modelID: "iPhone Duo"))
check("Duo by short side", R.isDuoDevice(idiom: .phone, screenShortSide: 669, modelID: ""))
check("iPhone 18 Pro is not a Duo", !R.isDuoDevice(idiom: .phone, screenShortSide: 402, modelID: "iPhone18,1"))
check("iPhone Pro Max is not a Duo", !R.isDuoDevice(idiom: .phone, screenShortSide: 440, modelID: "iPhone18,2"))
check("iPad is never a Duo (short side)", !R.isDuoDevice(idiom: .pad, screenShortSide: 1032, modelID: "iPad17,1"))
check("device pad", R.device(idiom: .pad, isDuo: false) == .pad)
check("device pad even if flagged duo", R.device(idiom: .pad, isDuo: true) == .pad)
check("device duo", R.device(idiom: .phone, isDuo: true) == .duo)
check("device phone", R.device(idiom: .phone, isDuo: false) == .phone)

// AC-FOLD-05: no invented hinge on any iPad or iPhone size
let pads: [(CGFloat, CGFloat, Bool)] = [(1032, 1376, true), (1376, 1032, true), (834, 1210, true), (1210, 834, true), (744, 1133, true), (1133, 744, true),
    (928, 1032, true), (678, 1032, true), (438, 1032, false), (639, 1376, false), (383, 1376, false), (375, 960, false), (1366, 1024, true), (1180, 820, true), (500, 700, false)]
for (w, h, reg) in pads {
    let p = R.posture(size: CGSize(width: w, height: h), regions: [], device: .pad, regular: reg)
    check("iPad \(Int(w))x\(Int(h)) single", p == .single)
}
let phones: [(CGFloat, CGFloat, Bool)] = [(402, 874, false), (874, 402, false), (440, 956, false), (956, 440, true), (375, 812, false)]
for (w, h, reg) in phones {
    check("iPhone \(Int(w))x\(Int(h)) single", R.posture(size: CGSize(width: w, height: h), regions: [], device: .phone, regular: reg) == .single)
    // even a stray region never gives an iPhone a fold
    check("iPhone \(Int(w))x\(Int(h)) ignores regions", R.posture(size: CGSize(width: w, height: h), regions: [vFold(h, active: true)], device: .phone, regular: reg) == .single)
}

// Duo postures
let open = R.posture(size: CGSize(width: 951, height: 669), regions: [vFold(669, active: false)], device: .duo, regular: true)
check("DF-L open", open.name == "open")
check("DF-L fold is the real crease", open.fold == CGRect(x: 455.5, y: 0, width: 40, height: 669))
let book = R.posture(size: CGSize(width: 951, height: 669), regions: [vFold(669, active: true)], device: .duo, regular: true)
check("DP-L book", book.name == "book" && book.fold?.minX == 455.5)
let upright = R.posture(size: CGSize(width: 669, height: 951), regions: [hFold(669, active: false)], device: .duo, regular: true)
check("DF-P open upright keeps its crease", upright.name == "open" && upright.fold?.minY == 455.5 && upright.fold?.height == 40)
let tt = R.posture(size: CGSize(width: 669, height: 951), regions: [hFold(669, active: true)], device: .duo, regular: true)
check("DP-P tabletop", tt.name == "tabletop" && tt.fold?.minY == 455.5)
check("27.1 fully open reports [] -> centre crease", R.posture(size: CGSize(width: 951, height: 669), regions: [], device: .duo, regular: true) == R.Posture(name: "open", fold: CGRect(x: 455.5, y: 0, width: 40, height: 669)))
check("Duo closed front single", R.posture(size: CGSize(width: 466, height: 678), regions: [], device: .duo, regular: false) == .single)
check("Duo closed sideways single", R.posture(size: CGSize(width: 678, height: 466), regions: [], device: .duo, regular: false) == .single)
check("Duo upright, no regions: no invented horizontal fold", R.posture(size: CGSize(width: 669, height: 951), regions: [], device: .duo, regular: true) == .single)

// AC-FOLD-03: fold validity (140 each side vertical, 160 above and below horizontal)
check("vertical 140/140 valid", R.verticalFoldValid(leading: 140, trailing: 140))
check("vertical 139 invalid", !R.verticalFoldValid(leading: 139, trailing: 400))
check("horizontal 160/160 valid", R.horizontalFoldValid(above: 160, below: 160))
check("horizontal 159 below invalid (was 70)", !R.horizontalFoldValid(above: 400, below: 159))
let low = R.posture(size: CGSize(width: 669, height: 951), regions: [.init(frame: CGRect(x: 0, y: 800, width: 669, height: 40), active: true)], device: .duo, regular: true)
check("horizontal fold 111pt from the bottom is ignored", low == .single)
let edge = R.posture(size: CGSize(width: 951, height: 669), regions: [.init(frame: CGRect(x: 100, y: 0, width: 40, height: 669), active: true)], device: .duo, regular: true)
check("vertical fold 100pt from the edge is ignored", edge == .single)

// Fold attribute
check("fold attr", R.foldAttribute(CGRect(x: 455.5, y: 0, width: 40, height: 669)) == "455.5,0,40,669")
check("fold attr none", R.foldAttribute(nil) == "")

// Frozen constants (AC-PROC-03)
check("frozen duoShortSide", R.duoShortSide == 500)
check("frozen splitMinWidth", R.splitMinWidth == 700)
check("frozen minPaneVertical", R.minPaneVertical == 140)
check("frozen minPaneHorizontal", R.minPaneHorizontal == 160)

print("MWRouting tests: \(passed) passed, \(failed) failed")
exit(failed == 0 ? 0 : 1)
