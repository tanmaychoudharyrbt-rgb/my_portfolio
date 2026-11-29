import Foundation
import Vision
import CoreImage
import CoreImage.CIFilterBuiltins

let inputPath = "/Users/tanmaychoudhary/my_portfolio/public/images/tanmay-portrait-bright.jpg"
let outputPath = "/Users/tanmaychoudhary/my_portfolio/public/images/tanmay-cutout.png"

guard let inputURL = URL(string: "file://" + inputPath),
      let ciImage = CIImage(contentsOf: inputURL) else {
    print("Failed to load input image from \(inputPath)")
    exit(1)
}

let request = VNGeneratePersonSegmentationRequest()
request.qualityLevel = .accurate
request.outputPixelFormat = kCVPixelFormatType_OneComponent8

let handler = VNImageRequestHandler(ciImage: ciImage, options: [:])
do {
    try handler.perform([request])
    guard let maskPixelBuffer = request.results?.first?.pixelBuffer else {
        print("No segmentation result")
        exit(1)
    }

    var maskCI = CIImage(cvPixelBuffer: maskPixelBuffer)
    
    // Scale mask to match original image dimensions
    let scaleX = ciImage.extent.width / maskCI.extent.width
    let scaleY = ciImage.extent.height / maskCI.extent.height
    maskCI = maskCI.transformed(by: CGAffineTransform(scaleX: scaleX, y: scaleY))

    // Mask the image: blend with alpha
    let filter = CIFilter(name: "CIBlendWithMask")!
    filter.setValue(ciImage, forKey: kCIInputImageKey)
    filter.setValue(CIImage.empty(), forKey: kCIInputBackgroundImageKey)
    filter.setValue(maskCI, forKey: kCIInputMaskImageKey)

    guard let outputCI = filter.outputImage else {
        print("Filter failed")
        exit(1)
    }

    let context = CIContext(options: nil)
    guard let colorSpace = CGColorSpace(name: CGColorSpace.sRGB) else {
        print("Color space error")
        exit(1)
    }

    let outputURL = URL(fileURLWithPath: outputPath)
    try context.writePNGRepresentation(of: outputCI, to: outputURL, format: .RGBA8, colorSpace: colorSpace)
    print("SUCCESS: Wrote cutout to \(outputPath)")
} catch {
    print("Error: \(error)")
    exit(1)
}
