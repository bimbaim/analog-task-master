/**
 * Help command - Display usage information
 */
function help() {
    console.log(`
🦕 bimbaim - Project Management Tool

USAGE:
  node analog-task-master.js <command> [options]

COMMANDS:
  setup     Install dependencies and build projects
  run       Start all bimbaim services (backend, frontend, proxy)
  help      Show this help message

OPTIONS:
  --dev     Run in development mode (skips build step)

EXAMPLES:
  node analog-task-master.js setup          # Install deps and build projects
  node analog-task-master.js setup --dev    # Install deps only (skip build)
  node analog-task-master.js run            # Start all services in production mode
  node analog-task-master.js run --dev      # Start all services in development mode
  node analog-task-master.js help           # Show this help

CONFIGURATION:
  Environment variables starting with GLOBAL_ will be processed and made 
  available without the prefix. For example:
    GLOBAL_APP_HOST=127.0.0.1 becomes APP_HOST=127.0.0.1

SERVICES:
  • Backend: NestJS API server
  • Frontend: Next.js web application  
  • Proxy: Fastify reverse proxy

For more information, visit: https://github.com/your-org/analog-task-master
`);
}

module.exports = help;