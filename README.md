# Personal Tools CLI

A command-line interface tool library for general purposes, starting with powerful image conversion capabilities.

## Features

- 🖼️ **Image Conversion**: Convert images between formats with resizing, quality control, and batch processing
- 🔧 **Extensible**: Built to easily add new tools and features
- 🚀 **Fast**: Built with TypeScript and optimized for performance
- 📁 **Batch Processing**: Process entire folders with recursive support

## Installation

### Prerequisites

- Node.js 16.0.0 or higher
- npm or yarn

### Install Dependencies

```bash
npm install
```

### Build the Project

```bash
npm run build
```

### Make Globally Available (Optional)

```bash
npm link
```

After linking, you can use `personal-tools` command globally.

## Usage

### Image Conversion

Convert images in a folder to different formats and dimensions.

#### Basic Usage

```bash
# Convert all images in a folder to JPEG
npm start image-convert ./path/to/images

# Or use the shorter alias
npm start img ./path/to/images
```

#### Advanced Usage

```bash
# Convert with custom output folder and format
npm start image-convert ./input-folder -o ./output-folder -f webp

# Resize images while converting
npm start image-convert ./input-folder -w 1920 -h 1080 -f png

# High quality conversion with recursive processing
npm start image-convert ./input-folder -q 95 -f webp --recursive

# Convert with specific fit mode
npm start image-convert ./input-folder -w 800 -h 600 --fit contain

# Overwrite existing files
npm start image-convert ./input-folder --overwrite
```

#### Options

| Option | Alias | Description | Default |
|--------|-------|-------------|---------|
| `--output` | `-o` | Output folder path | `./converted` |
| `--width` | `-w` | Target width in pixels | (original) |
| `--height` | `-h` | Target height in pixels | (original) |
| `--format` | `-f` | Output format: `jpeg`, `png`, `webp`, `avif`, `tiff` | `jpeg` |
| `--quality` | `-q` | Image quality (1-100) | `80` |
| `--fit` | | Resize fit mode: `cover`, `contain`, `fill`, `inside`, `outside` | `cover` |
| `--recursive` | | Process subdirectories | `false` |
| `--overwrite` | | Overwrite existing files | `false` |

#### Supported Input Formats

- JPEG (`.jpg`, `.jpeg`)
- PNG (`.png`)
- WebP (`.webp`)
- TIFF (`.tiff`, `.tif`)
- BMP (`.bmp`)
- GIF (`.gif`)

#### Output Formats

- **JPEG**: Universal compatibility, good compression
- **PNG**: Lossless compression, transparency support
- **WebP**: Modern format, excellent compression
- **AVIF**: Next-gen format, best compression
- **TIFF**: High quality, professional use

#### Fit Modes

- **cover**: Crop to fit dimensions (default)
- **contain**: Fit within dimensions, may have padding
- **fill**: Stretch to fit dimensions exactly
- **inside**: Resize to fit inside dimensions
- **outside**: Resize to fit outside dimensions

## Examples

### Example 1: Basic Conversion

```bash
npm start image-convert ./photos -o ./converted-photos -f webp
```

Converts all images in `./photos` to WebP format and saves them in `./converted-photos`.

### Example 2: Resize and Convert

```bash
npm start image-convert ./raw-photos -w 1920 -h 1080 -f jpeg -q 90
```

Resizes all images to 1920x1080 and converts them to JPEG with 90% quality.

### Example 3: Thumbnail Generation

```bash
npm start image-convert ./original -w 300 -h 300 --fit cover -o ./thumbnails
```

Creates 300x300 thumbnails from original images.

### Example 4: Recursive Processing

```bash
npm start image-convert ./photo-archive --recursive -f webp -q 85
```

Processes all images in `./photo-archive` and its subdirectories, converting them to WebP.

## Development

### Project Structure

```
src/
├── cli.ts                 # Main CLI entry point
├── commands/              # CLI commands
│   └── image-convert.ts   # Image conversion command
└── utils/                 # Utility classes
    └── image-converter.ts # Image processing logic
```

### Development Scripts

```bash
# Development mode (TypeScript directly)
npm run dev image-convert ./test-images

# Build the project
npm run build

# Watch mode for development
npm run watch

# Run the built CLI
npm start
```

### Adding New Tools

1. Create a new command file in `src/commands/`
2. Implement your command using the Commander.js pattern
3. Add utility classes in `src/utils/` if needed
4. Import and register the command in `src/cli.ts`
5. Update this README with documentation

Example command structure:

```typescript
import { Command } from 'commander';

export const myNewCommand = new Command('my-command')
  .description('Description of my command')
  .argument('<input>', 'Input description')
  .option('-o, --option <value>', 'Option description')
  .action(async (input: string, options: any) => {
    // Command implementation
  });
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Implement your changes
4. Add documentation
5. Test your changes
6. Submit a pull request

## License

ISC

## Future Features

- 📷 **EXIF Data Management**: Read, modify, and strip EXIF data
- 🎨 **Image Filters**: Apply artistic filters and effects
- 📊 **File Organization**: Organize files by date, size, or metadata
- 🔗 **API Tools**: HTTP client and API testing utilities
- 📝 **Text Processing**: Text manipulation and formatting tools
- 🗃️ **Archive Tools**: Compression and extraction utilities

## Troubleshooting

### Common Issues

1. **"sharp" installation errors**: Make sure you have the required build tools for your platform
2. **Permission errors**: Use `sudo` on macOS/Linux or run as administrator on Windows
3. **Memory issues with large images**: Process images in smaller batches

### Getting Help

- Check the command help: `npm start <command> --help`
- Verify input paths exist and contain supported image formats
- Ensure you have write permissions to the output directory

---

Made with ❤️ for productivity and automation
