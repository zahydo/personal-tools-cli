import * as fs from 'fs';
import * as path from 'path';
import sharp from 'sharp';
import { glob } from 'glob';

export interface ConversionOptions {
  outputPath: string;
  width?: number;
  height?: number;
  format: 'jpeg' | 'png' | 'webp' | 'avif' | 'tiff';
  quality: number;
  fit: 'cover' | 'contain' | 'fill' | 'inside' | 'outside';
  recursive: boolean;
  overwrite: boolean;
}

export interface ConversionResult {
  processedCount: number;
  skippedCount: number;
  errors: string[];
}

export class ImageConverter {
  private readonly supportedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.tiff', '.tif', '.bmp', '.gif'];

  async convertImages(inputPath: string, options: ConversionOptions): Promise<ConversionResult> {
    const result: ConversionResult = {
      processedCount: 0,
      skippedCount: 0,
      errors: []
    };

    try {
      // Verify input path exists
      if (!fs.existsSync(inputPath)) {
        throw new Error(`Input path does not exist: ${inputPath}`);
      }

      // Create output directory if it doesn't exist
      if (!fs.existsSync(options.outputPath)) {
        fs.mkdirSync(options.outputPath, { recursive: true });
      }

      // Find all image files
      const pattern = options.recursive 
        ? path.join(inputPath, '**', '*')
        : path.join(inputPath, '*');
      
      const files = await glob(pattern);
      const imageFiles = files.filter(file => {
        const ext = path.extname(file).toLowerCase();
        return this.supportedExtensions.includes(ext) && fs.statSync(file).isFile();
      });

      if (imageFiles.length === 0) {
        console.warn('No supported image files found in the specified path.');
        return result;
      }

      // Process each image
      for (const file of imageFiles) {
        try {
          await this.convertSingleImage(file, inputPath, options);
          result.processedCount++;
        } catch (error) {
          const errorMessage = `Failed to process ${file}: ${error instanceof Error ? error.message : error}`;
          result.errors.push(errorMessage);
          result.skippedCount++;
        }
      }

    } catch (error) {
      result.errors.push(`General error: ${error instanceof Error ? error.message : error}`);
    }

    return result;
  }

  private async convertSingleImage(
    inputFile: string, 
    basePath: string, 
    options: ConversionOptions
  ): Promise<void> {
    const relativePath = path.relative(basePath, inputFile);
    const outputFileName = this.generateOutputFileName(relativePath, options.format);
    const outputFile = path.join(options.outputPath, outputFileName);

    // Check if output file exists and overwrite option
    if (fs.existsSync(outputFile) && !options.overwrite) {
      throw new Error(`Output file already exists (use --overwrite to replace): ${outputFile}`);
    }

    // Ensure output directory exists
    const outputDir = path.dirname(outputFile);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Process the image
    let sharpInstance = sharp(inputFile);

    // Apply resizing if dimensions are specified
    if (options.width || options.height) {
      sharpInstance = sharpInstance.resize(options.width, options.height, {
        fit: options.fit,
        withoutEnlargement: false
      });
    }

    // Apply format and quality settings
    switch (options.format) {
      case 'jpeg':
        sharpInstance = sharpInstance.jpeg({ quality: options.quality });
        break;
      case 'png':
        sharpInstance = sharpInstance.png({ 
          quality: options.quality,
          compressionLevel: Math.floor((100 - options.quality) / 10)
        });
        break;
      case 'webp':
        sharpInstance = sharpInstance.webp({ quality: options.quality });
        break;
      case 'avif':
        sharpInstance = sharpInstance.avif({ quality: options.quality });
        break;
      case 'tiff':
        sharpInstance = sharpInstance.tiff({ quality: options.quality });
        break;
    }

    // Save the processed image
    await sharpInstance.toFile(outputFile);
  }

  private generateOutputFileName(relativePath: string, format: string): string {
    const parsed = path.parse(relativePath);
    const extension = format === 'jpeg' ? 'jpg' : format;
    return path.join(parsed.dir, `${parsed.name}.${extension}`);
  }
}
