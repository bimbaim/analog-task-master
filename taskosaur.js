#!/usr/bin/env node

const { cli } = require('./analog-task-master/cli');

// Run the CLI
cli().catch((error) => {
    console.error('❌ Fatal error:', error.message);
    process.exit(1);
});