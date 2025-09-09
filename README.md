# PDF to Image CLI

A Node.js command-line tool to convert PDF slides/pages to images with customizable options.

## Features

- ✅ Convert all pages of a PDF to individual images
- 🎨 Support for multiple image formats (PNG, JPG, JPEG)
- ⚙️ Customizable resolution, quality, and output directory
- 🔧 Flexible filename prefixes
- 🎯 Comprehensive error handling and validation
- 🌈 Colored console output for better UX

## Prerequisites

This tool requires **GraphicsMagick** or **ImageMagick** to be installed on your system.

### Installation Instructions:

**macOS (using Homebrew):**

```bash
brew install graphicsmagick
```

**Ubuntu/Debian:**

```bash
sudo apt-get install graphicsmagick
```

**Windows:**
Download and install from: http://www.graphicsmagick.org/download.html

## Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Basic Usage

```bash
node index.js <pdf-file>
```

### Global Installation (Optional)

```bash
npm install -g .
pdf2img <pdf-file>
```

### Command Line Options

| Option               | Short | Description                       | Default    |
| -------------------- | ----- | --------------------------------- | ---------- |
| `--output <dir>`     | `-o`  | Output directory for images       | `./output` |
| `--format <format>`  | `-f`  | Image format (png, jpg, jpeg)     | `png`      |
| `--density <number>` | `-d`  | Image resolution in DPI (72-600)  | `150`      |
| `--quality <number>` | `-q`  | Image quality (1-100)             | `90`       |
| `--prefix <string>`  |       | Filename prefix for output images | `slide`    |
| `--help`             | `-h`  | Show help information             |            |
| `--version`          | `-V`  | Show version number               |            |

### Examples

**Convert PDF with default settings:**

```bash
node index.js presentation.pdf
```

**Convert to JPEG format with custom output directory:**

```bash
node index.js presentation.pdf --format jpg --output ./images
```

**High-quality conversion with custom prefix:**

```bash
node index.js slides.pdf --density 300 --quality 95 --prefix page --output ./high-res
```

**Convert with all custom options:**

```bash
node index.js document.pdf -o ./converted -f png -d 200 -q 85 --prefix slide
```

## Output

The tool will create individual image files for each page of the PDF:

```
output/
├── slide.1.png
├── slide.2.png
├── slide.3.png
└── ...
```

## Error Handling

The tool provides comprehensive error messages for common issues:

- ❌ PDF file not found
- ❌ Invalid file format (non-PDF files)
- ❌ GraphicsMagick/ImageMagick not installed
- ❌ Invalid parameters (density, quality, format)
- ❌ Permission issues with output directory

## Technical Details

- **Built with:** Node.js
- **PDF Processing:** pdf2pic library
- **CLI Framework:** Commander.js
- **Console Output:** Chalk for colored output
- **Image Backend:** GraphicsMagick/ImageMagick

## Troubleshooting

### "spawn" error or conversion fails

This usually means GraphicsMagick or ImageMagick is not installed or not in your PATH. Please follow the installation instructions above.

### Permission denied errors

Make sure you have write permissions to the output directory, or specify a different output directory using the `-o` option.

### Large PDF files

For very large PDF files, consider:

- Reducing the density (DPI) for smaller file sizes
- Using JPEG format instead of PNG for better compression
- Processing pages in smaller batches if memory usage becomes an issue

## License

MIT License - Feel free to use this tool for any purpose.

## Contributing

Feel free to submit issues, feature requests, or pull requests to improve this tool!
