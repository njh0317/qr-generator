# Design Document: QR Code Generator

## Overview

A lightweight React web application that generates customizable QR codes using the qrcode.react library. The application provides a simple, icon-driven interface for generating QR codes with custom colors, logo insertion, size adjustment, and download capabilities in PNG/SVG formats.

## Architecture

The application follows a simple component-based architecture with React state management. Given the straightforward nature of the feature (core QR generation is ~10 lines with qrcode.react), we use a single-page layout with controlled components.

```mermaid
graph TD
    A[App] --> B[QRCodeGenerator]
    B --> C[TextInput]
    B --> D[ColorPicker]
    B --> E[LogoUploader]
    B --> F[SizeSlider]
    B --> G[QRCodePreview]
    B --> H[DownloadButtons]
    
    G --> I[qrcode.react]
    H --> J[PNG Export]
    H --> K[SVG Export]
```

## Components and Interfaces

### QRCodeGenerator (Main Component)

The central component that manages all QR code state and renders child components.

```typescript
interface QRCodeState {
  text: string;
  fgColor: string;
  bgColor: string;
  size: number;
  logoUrl: string | null;
}

// Default state
const defaultState: QRCodeState = {
  text: '',
  fgColor: '#000000',
  bgColor: '#FFFFFF',
  size: 256,
  logoUrl: null
};
```

### TextInput Component

Simple controlled input for QR code content.

```typescript
interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
}
```

### ColorPicker Component

Dual color picker for foreground and background colors.

```typescript
interface ColorPickerProps {
  fgColor: string;
  bgColor: string;
  onFgColorChange: (color: string) => void;
  onBgColorChange: (color: string) => void;
}
```

### LogoUploader Component

Handles logo file upload and preview.

```typescript
interface LogoUploaderProps {
  logoUrl: string | null;
  onLogoChange: (url: string | null) => void;
}

// Accepted file types
const ACCEPTED_FORMATS = ['image/png', 'image/jpeg', 'image/svg+xml'];
```

### SizeSlider Component

Range slider for QR code size adjustment.

```typescript
interface SizeSliderProps {
  size: number;
  onSizeChange: (size: number) => void;
  min?: number;  // default: 128
  max?: number;  // default: 512
}
```

### QRCodePreview Component

Renders the QR code using qrcode.react with optional logo overlay.

```typescript
interface QRCodePreviewProps {
  text: string;
  fgColor: string;
  bgColor: string;
  size: number;
  logoUrl: string | null;
}
```

### DownloadButtons Component

Provides PNG and SVG download functionality.

```typescript
interface DownloadButtonsProps {
  qrRef: React.RefObject<HTMLDivElement>;
  filename?: string;
}
```

## Data Models

### QR Code Configuration

```typescript
interface QRCodeConfig {
  // Content to encode
  value: string;
  
  // Visual customization
  fgColor: string;      // Foreground (dark modules) color
  bgColor: string;      // Background (light modules) color
  size: number;         // Dimensions in pixels
  
  // Logo settings
  imageSettings?: {
    src: string;
    height: number;
    width: number;
    excavate: boolean;  // Remove QR modules behind logo
  };
  
  // Error correction level (higher for logos)
  level: 'L' | 'M' | 'Q' | 'H';
}
```

### File Export Configuration

```typescript
interface ExportConfig {
  format: 'png' | 'svg';
  filename: string;
  quality?: number;  // For PNG (0-1)
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: QR Code Content Consistency

*For any* non-empty text input, the generated QR code SHALL encode exactly that text, and decoding the QR code SHALL return the original input text.

**Validates: Requirements 1.1**

### Property 2: Color Application Consistency

*For any* valid hex color values for foreground and background, the rendered QR code SHALL display those exact colors in the respective modules.

**Validates: Requirements 2.1, 2.2**

### Property 3: Size Transformation Consistency

*For any* size value within the valid range (128-512px), the rendered QR code dimensions SHALL equal the specified size.

**Validates: Requirements 4.1, 4.2**

### Property 4: Export Content Preservation

*For any* QR code configuration (text, colors, size, logo), exporting to PNG or SVG and re-importing SHALL produce a visually equivalent result.

**Validates: Requirements 5.1, 5.2, 5.3, 5.4, 5.5**

### Property 5: Logo Insertion Preserves Scannability

*For any* valid logo image within size constraints, the QR code with logo inserted SHALL remain scannable and decode to the original text.

**Validates: Requirements 3.1, 3.2**

## Error Handling

### Input Validation

| Error Condition | Handling |
|----------------|----------|
| Empty text input | Display placeholder QR code or empty state |
| Invalid hex color | Fallback to default color, show visual indicator |
| Invalid image format | Reject upload, show error icon |
| Image too large | Reject or resize, show feedback |

### Export Errors

| Error Condition | Handling |
|----------------|----------|
| Canvas rendering fails | Show error icon on download button |
| SVG generation fails | Fallback to PNG option |
| Download blocked | Show browser permission guidance |

### Runtime Errors

- Logo loading failure: Remove logo, show placeholder
- State corruption: Reset to default state

## Testing Strategy

**Note:** Tests are skipped for this implementation to prioritize speed. Manual testing will be used to verify functionality.

### Manual Testing Checklist

- Enter text and verify QR code updates in real-time
- Change foreground/background colors and verify visual update
- Upload logo and verify it appears centered in QR code
- Adjust size slider and verify QR code resizes
- Download as PNG and verify file contains correct QR code
- Download as SVG and verify file contains correct QR code
- Test on mobile viewport for responsive layout
