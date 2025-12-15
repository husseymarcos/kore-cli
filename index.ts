#!/usr/bin/env bun

import { Command } from "commander";
import { newCommand } from "./src/commands/new";
import { startCommand } from "./src/commands/start";
import { prCommand } from "./src/commands/pr";
import { tuiCommand } from "./src/commands/tui";

const program = new Command();

program
  .name("kore")
  .description("Developer-first CLI project management tool")
  .version("0.1.0");

program
  .command("new")
  .description("Quick-create a new ticket")
  .option("-t, --title <title>", "Ticket title")
  .action(newCommand);

program
  .command("start")
  .description("Move ticket to 'In Progress' and switch branches")
  .argument("<id>", "Ticket ID")
  .action(startCommand);

program
  .command("pr")
  .description("Push current branch and open PR creation")
  .action(prCommand);

program
  .command("tui")
  .description("Launch interactive Kanban board (default)")
  .action(tuiCommand);

program.action(() => {
  tuiCommand();
});

program.parse();
