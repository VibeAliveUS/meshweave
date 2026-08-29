import SwiftUI

struct ContentView: View {
    var body: some View {
        GlobeWebView()
            .ignoresSafeArea()
            .statusBarHidden(true)
            .persistentSystemOverlays(.hidden)
    }
}

#Preview {
    ContentView()
        .preferredColorScheme(.dark)
}
