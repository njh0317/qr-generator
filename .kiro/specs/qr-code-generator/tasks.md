# Implementation Plan: QR Code Generator

## Overview

A streamlined implementation using qrcode.react for core QR generation. The focus is on speed with minimal code - core QR generation is ~10 lines with the library.

## Tasks

- [x] 1. Set up project and install dependencies
  - Initialize React project (if not exists) or use existing setup
  - Install qrcode.react: `npm install qrcode.react`
  - Install html-to-image for PNG export: `npm install html-to-image`
  - _Requirements: 1.1, 5.1, 5.2_

- [ ] 2. Create QRCodeGenerator main component
  - [x] 2.1 Create QRCodeGenerator component with state management
    - Create `src/components/QRCodeGenerator.tsx`
    - Implement state for text, fgColor, bgColor, size, logoUrl
    - Set up default values (size: 256, colors: black/white)
    - _Requirements: 1.1, 1.2, 1.3_

  - [x] 2.2 Add QR code preview using qrcode.react
    - Import and render QRCodeSVG from qrcode.react
    - Pass state values as props (value, fgColor, bgColor, size)
    - Configure error correction level 'H' for logo support
    - _Requirements: 1.1, 3.2_

- [ ] 3. Implement customization controls
  - [x] 3.1 Add text input field
    - Create controlled input for QR content
    - Wire onChange to update state
    - _Requirements: 1.1, 1.3_

  - [x] 3.2 Add color pickers for foreground and background
    - Use native HTML color input type
    - Add hex value display/input
    - _Requirements: 2.1, 2.2, 2.3_

  - [x] 3.3 Add size slider
    - Create range input (128-512px)
    - Display current size value
    - _Requirements: 4.1, 4.2_

  - [x] 3.4 Add logo uploader
    - Create file input accepting PNG, JPG, SVG
    - Convert uploaded file to data URL
    - Add imageSettings to QRCodeSVG for logo overlay
    - Add remove logo button
    - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [ ] 4. Implement download functionality
  - [x] 4.1 Add PNG download
    - Use html-to-image to capture QR code container
    - Trigger download with generated filename
    - _Requirements: 5.1, 5.3, 5.4, 5.5_

  - [x] 4.2 Add SVG download
    - Extract SVG element from QRCodeSVG
    - Create blob and trigger download
    - _Requirements: 5.2, 5.3, 5.4, 5.5_

- [x] 5. Style the UI with icons
  - Add icon-based buttons (download, upload, color)
  - Create responsive layout (flexbox/grid)
  - Style for clean, minimal appearance
  - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [x] 6. Final integration
  - Wire QRCodeGenerator into App.tsx
  - Verify all features work together
  - Manual testing per design checklist
  - _Requirements: All_

## Notes

- Tests are skipped per user request to prioritize speed
- Core QR generation with qrcode.react is ~10 lines
- Use QRCodeSVG component for better quality and SVG export
- Error correction level 'H' (highest) enables logo insertion while maintaining scannability
