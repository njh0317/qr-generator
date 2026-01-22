import { useState, useRef } from 'react';
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react';

export default function QRCodeGenerator() {
  const [text, setText] = useState('https://example.com');
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [size, setSize] = useState(256);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const qrRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setLogoUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const downloadPng = () => {
    const canvas = canvasRef.current?.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `qrcode-${size}px.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const downloadSvg = () => {
    const svg = qrRef.current?.querySelector('svg');
    if (!svg) return;
    const clonedSvg = svg.cloneNode(true) as SVGElement;
    clonedSvg.setAttribute('width', String(size));
    clonedSvg.setAttribute('height', String(size));
    const svgData = new XMLSerializer().serializeToString(clonedSvg);
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const link = document.createElement('a');
    link.download = `qrcode-${size}px.svg`;
    link.href = URL.createObjectURL(blob);
    link.click();
  };

  return (
    <div className="container">
      <h1>QR Code Generator</h1>
      
      <div className="preview" ref={qrRef}>
        <QRCodeSVG
          value={text || ' '}
          size={size}
          fgColor={fgColor}
          bgColor={bgColor}
          level="H"
          imageSettings={logoUrl ? {
            src: logoUrl,
            height: size * 0.2,
            width: size * 0.2,
            excavate: true,
          } : undefined}
        />
      </div>

      {/* Hidden canvas for PNG export at full size */}
      <div ref={canvasRef} style={{ position: 'absolute', left: '-9999px' }}>
        <QRCodeCanvas
          value={text || ' '}
          size={size}
          fgColor={fgColor}
          bgColor={bgColor}
          level="H"
          imageSettings={logoUrl ? {
            src: logoUrl,
            height: size * 0.2,
            width: size * 0.2,
            excavate: true,
          } : undefined}
        />
      </div>

      <div className="controls">
        <div className="control-group">
          <label>📝 Content</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter URL or text"
          />
        </div>

        <div className="control-row">
          <div className="control-group">
            <label>🎨 Foreground</label>
            <div className="color-input">
              <input type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} />
              <input type="text" value={fgColor} onChange={(e) => setFgColor(e.target.value)} />
            </div>
          </div>
          <div className="control-group">
            <label>🖼️ Background</label>
            <div className="color-input">
              <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
              <input type="text" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="control-group">
          <label>📐 Size: {size}px</label>
          <input
            type="range"
            min="128"
            max="512"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          />
        </div>

        <div className="control-group">
          <label>🏷️ Logo</label>
          <div className="logo-controls">
            <label className="upload-btn">
              📤 Upload
              <input
                type="file"
                accept="image/png,image/jpeg,image/svg+xml"
                onChange={handleLogoUpload}
                hidden
              />
            </label>
            {logoUrl && (
              <button className="remove-btn" onClick={() => setLogoUrl(null)}>
                ❌ Remove
              </button>
            )}
          </div>
        </div>

        <div className="download-buttons">
          <button onClick={downloadPng}>📥 PNG</button>
          <button onClick={downloadSvg}>📥 SVG</button>
        </div>
      </div>

      <footer className="footer">
        © 2026 <a href="https://wisdomslab.com" target="_blank" rel="noopener noreferrer">wisdomslab.com</a>
      </footer>
    </div>
  );
}
