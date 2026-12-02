import AppKit
import Foundation

let out = URL(fileURLWithPath: CommandLine.arguments[1])
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)
let navy = CGColor(srgbRed: 0x1B / 255, green: 0x3A / 255, blue: 0x63 / 255, alpha: 1)
let gold = CGColor(srgbRed: 0xE9 / 255, green: 0xBE / 255, blue: 0x5E / 255, alpha: 1)
let white = CGColor(gray: 1, alpha: 1)
let black = CGColor(gray: 0, alpha: 1)

enum Style { case flat, rounded(inset: CGFloat, radius: CGFloat), foreground(CGColor, inset: CGFloat), toolbar }

func ring(_ ctx: CGContext, center c: CGFloat, radius r: CGFloat) {
    for i in 0...280 {
        let a = CGFloat(40 + i) * .pi / 180
        let p = CGPoint(x: c + r * cos(a), y: c + r * sin(a))
        i == 0 ? ctx.move(to: p) : ctx.addLine(to: p)
    }
    ctx.strokePath()
}

func triangle(_ ctx: CGContext, _ pts: [CGPoint], join: CGFloat) {
    ctx.addLines(between: pts)
    ctx.closePath()
    ctx.setLineWidth(join)
    ctx.drawPath(using: .fillStroke)
}

func dot(_ ctx: CGContext, _ p: CGPoint, _ r: CGFloat) {
    ctx.fillEllipse(in: CGRect(x: p.x - r, y: p.y - r, width: 2 * r, height: 2 * r))
}

func render(_ px: Int, style: Style, name: String) {
    let cs = CGColorSpace(name: CGColorSpace.sRGB)!
    var info = CGImageAlphaInfo.premultipliedLast.rawValue
    if case .flat = style { info = CGImageAlphaInfo.noneSkipLast.rawValue }
    let ctx = CGContext(data: nil, width: px, height: px, bitsPerComponent: 8, bytesPerRow: 0, space: cs, bitmapInfo: info)!
    ctx.setLineCap(.round)
    ctx.setLineJoin(.round)
    ctx.translateBy(x: 0, y: CGFloat(px))

    if case .toolbar = style {
        let s = CGFloat(px) / 16
        ctx.scaleBy(x: s, y: -s)
        ctx.setFillColor(black)
        ctx.setStrokeColor(black)
        ctx.setLineWidth(2)
        ring(ctx, center: 8, radius: 6)
        dot(ctx, CGPoint(x: 12.6, y: 4.14), 2)
        triangle(ctx, [CGPoint(x: 6.5, y: 5.5), CGPoint(x: 6.5, y: 10.5), CGPoint(x: 10.5, y: 8)], join: 0.01)
        return save(ctx, name)
    }

    let s = CGFloat(px) / 100
    ctx.scaleBy(x: s, y: -s)
    var mark = gold
    var inset: CGFloat = 0
    var ground: CGColor? = navy
    switch style {
    case .flat:
        ctx.setFillColor(navy)
        ctx.fill(CGRect(x: 0, y: 0, width: 100, height: 100))
    case .rounded(let i, let radius):
        inset = i
        let r = CGRect(x: i, y: i, width: 100 - 2 * i, height: 100 - 2 * i)
        ctx.addPath(CGPath(roundedRect: r, cornerWidth: radius, cornerHeight: radius, transform: nil))
        ctx.setFillColor(navy)
        ctx.fillPath()
    case .foreground(let c, let i):
        inset = i
        mark = c
        ground = nil
    case .toolbar:
        break
    }
    let k = (100 - 2 * inset) / 100
    ctx.translateBy(x: inset, y: inset)
    ctx.scaleBy(x: k, y: k)
    ctx.setStrokeColor(mark)
    ctx.setFillColor(mark)
    ctx.setLineWidth(10)
    ring(ctx, center: 50, radius: 26)
    let handle = CGPoint(x: 69.92, y: 33.29)
    if let ground {
        ctx.setFillColor(ground)
    } else {
        ctx.setBlendMode(.clear)
    }
    dot(ctx, handle, 10)
    ctx.setBlendMode(.normal)
    ctx.setFillColor(mark)
    dot(ctx, handle, 7)
    triangle(ctx, [CGPoint(x: 45, y: 39), CGPoint(x: 45, y: 61), CGPoint(x: 63, y: 50)], join: 4)
    save(ctx, name)
}

func save(_ ctx: CGContext, _ name: String) {
    let dest = CGImageDestinationCreateWithURL(out.appendingPathComponent(name) as CFURL, "public.png" as CFString, 1, nil)!
    CGImageDestinationAddImage(dest, ctx.makeImage()!, nil)
    CGImageDestinationFinalize(dest)
}

render(1024, style: .flat, name: "ios-1024.png")
render(1024, style: .foreground(gold, inset: 0), name: "ios-1024-dark.png")
render(1024, style: .foreground(white, inset: 0), name: "ios-1024-tinted.png")
for px in [16, 32, 64, 128, 256, 512, 1024] { render(px, style: .rounded(inset: 10, radius: 18), name: "mac-\(px).png") }
for px in [48, 64, 96, 128, 256, 512] { render(px, style: .rounded(inset: 0, radius: 18), name: "icon-\(px).png") }
for px in [128, 256, 384] { render(px, style: .rounded(inset: 0, radius: 18), name: "large-\(px).png") }
for px in [16, 19] { render(px, style: .toolbar, name: "toolbar-\(px).png") }
for px in [32, 38, 48, 72] { render(px, style: .foreground(black, inset: -20), name: "toolbar-\(px).png") }
print("ok")
