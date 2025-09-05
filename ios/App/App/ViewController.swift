import UIKit
import Capacitor

class ViewController: CAPViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        
        // Set the background color to match app theme (dark background)
        self.view.backgroundColor = UIColor.black
        
        // Configure the WebView to prevent white background during scroll
        if let webView = self.webView {
            webView.backgroundColor = UIColor.black
            webView.isOpaque = false
            webView.scrollView.backgroundColor = UIColor.black
            webView.scrollView.bounces = true // Keep bounce but with black background
            
            // Prevent white flash during page load
            webView.scrollView.contentInsetAdjustmentBehavior = .never
        }
    }
    
    override func viewWillAppear(_ animated: Bool) {
        super.viewWillAppear(animated)
        
        // Ensure background stays black when view appears
        self.view.backgroundColor = UIColor.black
    }
}