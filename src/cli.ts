#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { imageConvertCommand } from './commands/image-convert';


const program = new Command();

program
  .name('personal-tools')
  .description('A CLI tool library for general purposes')
  .version('1.0.0');

// Add image conversion command
program.addCommand(imageConvertCommand);

// Global error handling
process.on('uncaughtException', (error) => {
  console.error(chalk.red('Uncaught Exception:'), error.message);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error(chalk.red('Unhandled Rejection:'), reason);
  process.exit(1);
});

// Parse command line arguments
program.parse();
