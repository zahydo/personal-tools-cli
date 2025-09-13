import { Command } from 'commander';
import chalk from 'chalk';
import { ImageConverter } from '../utils/image-converter';


export const imageConvertCommand = new Command('image-convert')
  .alias('img')
  .description('Convert images in a folder to different formats and dimensions')
  .argument('<inputPath>', 'Path to the folder containing images to convert')
  .option('-o, --output <outputPath>', 'Output folder path', './converted')
  .option('-w, --width <width>', 'Target width in pixels')
  .option('-h, --height <height>', 'Target height in pixels')
  .option('-f, --format <format>', 'Output format (jpeg, png, webp, avif, tiff)', 'jpeg')
  .option('-q, --quality <quality>', 'Image quality (1-100, for lossy formats)', '80')
  .option('--fit <fit>', 'How to fit image (cover, contain, fill, inside, outside)', 'cover')
  .option('--recursive', 'Process subdirectories recursively', false)
  .option('--overwrite', 'Overwrite existing files', false)
  .action(async (inputPath: string, options: {
    output: string;
    width?: string;
    height?: string;
    format: string;
    quality: string;
    fit: string;
    recursive: boolean;
    overwrite: boolean;
  }) => {
    try {
      console.log(chalk.blue('🖼️  Starting image conversion...'));
      
      const converter = new ImageConverter();
      const result = await converter.convertImages(inputPath, {
        outputPath: options.output,
        width: options.width ? parseInt(options.width) : undefined,
        height: options.height ? parseInt(options.height) : undefined,
        format: options.format as 'jpeg' | 'png' | 'webp' | 'avif' | 'tiff',
        quality: parseInt(options.quality),
        fit: options.fit as 'cover' | 'contain' | 'fill' | 'inside' | 'outside',
        recursive: options.recursive,
        overwrite: options.overwrite
      });

      console.log(chalk.green('✅ Image conversion completed!'));
      console.log(chalk.cyan(`📊 Processed ${result.processedCount} images`));
      console.log(chalk.cyan(`⚠️  Skipped ${result.skippedCount} images`));
      
      if (result.errors.length > 0) {
        console.log(chalk.yellow(`❌ Errors: ${result.errors.length}`));
        result.errors.forEach((error: string) => {
          console.log(chalk.red(`   ${error}`));
        });
      }
    } catch (error) {
      console.error(chalk.red('❌ Error during image conversion:'), error instanceof Error ? error.message : error);
      process.exit(1);
    }
  });
