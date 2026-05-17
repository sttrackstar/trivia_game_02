#!/usr/bin/env node

import { program } from 'commander';
import triviaScore from '../src/lib/state.js';
import { showMainMenu } from '../src/lib/triviaLogic.js';

await showMainMenu(triviaScore);
program.parse(process.argv);