#!/usr/bin/env node

const { Command } = require('commander');
const chalk = require('chalk');
const fs = require('fs');
const path = require('path');
const { fromPath } = require("pdf2pic");

const program = new Command();

// Configure CLI program
program
  .name('pdf2img')
  .description('Convert PDF slides to images')
  .version('1.0.0')
  .argument('<pdf-file>', 'Path to the PDF file')
  .option('-o, --output <dir>', 'Output directory for images', './output')
  .option('-f, --format <format>', 'Output image format (png, jpg, jpeg)', 'png')
  .option('-d, --density <number>', 'Image density/resolution (DPI)', '150')
  .option('-q, --quality <number>', 'Image quality (1-100)', '90')
  .option('--prefix <string>', 'Filename prefix for output images', 'slide')
  .action(async (pdfFile, options) => {
    try {
      await convertPdfToImages(pdfFile, options);
    } catch (error) {
      console.error(chalk.red('Error:'), error.message);
      process.exit(1);
    }
  });

async function convertPdfToImages(pdfFile, options) {
  // Validate PDF file exists
  if (!fs.existsSync(pdfFile)) {
    throw new Error(`PDF file not found: ${pdfFile}`);
  }

  // Validate PDF file extension
  if (!pdfFile.toLowerCase().endsWith('.pdf')) {
    throw new Error('Input file must be a PDF (.pdf extension required)');
  }

  // Create output directory if it doesn't exist
  const outputDir = path.resolve(options.output);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
    console.log(chalk.green('✓'), `Created output directory: ${outputDir}`);
  }

  // Validate image format
  const validFormats = ['png', 'jpg', 'jpeg'];
  if (!validFormats.includes(options.format.toLowerCase())) {
    throw new Error(`Invalid format. Supported formats: ${validFormats.join(', ')}`);
  }

  // Validate density and quality
  const density = parseInt(options.density);
  const quality = parseInt(options.quality);
  
  if (isNaN(density) || density < 72 || density > 600) {
    throw new Error('Density must be a number between 72 and 600');
  }
  
  if (isNaN(quality) || quality < 1 || quality > 100) {
    throw new Error('Quality must be a number between 1 and 100');
  }

  console.log(chalk.blue('ℹ'), `Converting PDF: ${path.basename(pdfFile)}`);
  console.log(chalk.blue('ℹ'), `Output directory: ${outputDir}`);
  console.log(chalk.blue('ℹ'), `Format: ${options.format.toUpperCase()}, Density: ${density} DPI, Quality: ${quality}%`);

  // Configure pdf2pic
  const convert = fromPath(pdfFile, {
    density: density,
    saveFilename: options.prefix,
    savePath: outputDir,
    format: options.format.toLowerCase(),
    width: undefined, // Let density control the size
    height: undefined,
    quality: quality
  });

  try {
    console.log(chalk.yellow('⏳'), 'Converting pages...');
    
    // Convert all pages
    const results = await convert.bulk(-1, { responseType: "image" });
    
    if (!results || results.length === 0) {
      throw new Error('No pages were converted. Please check if the PDF is valid.');
    }

    // Display results
    console.log(chalk.green('✅'), `Successfully converted ${results.length} page(s):`);
    
    results.forEach((result, index) => {
      if (result.path) {
        console.log(chalk.green('  →'), `Page ${index + 1}: ${path.basename(result.path)}`);
      }
    });

    console.log(chalk.green('\n🎉'), `Conversion completed! Images saved to: ${outputDir}`);
    
  } catch (error) {
    if (error.message.includes('spawn')) {
      throw new Error(
        'PDF conversion failed. Please ensure GraphicsMagick or ImageMagick is installed.\n' +
        'Install GraphicsMagick:\n' +
        '  • macOS: brew install graphicsmagick\n' +
        '  • Ubuntu/Debian: sudo apt-get install graphicsmagick\n' +
        '  • Windows: Download from http://www.graphicsmagick.org/download.html'
      );
    }
    throw error;
  }
}

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error(chalk.red('\nUnexpected error:'), error.message);
  process.exit(1);
});

process.on('unhandledRejection', (error) => {
  console.error(chalk.red('\nUnhandled promise rejection:'), error.message);
  process.exit(1);
});

program.parse();
