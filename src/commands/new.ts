import { ensureKoreDataBranch } from "../git/utils";

export async function newCommand(options: { title?: string }) {
  console.log("Creating new ticket...");
  
  await ensureKoreDataBranch();
  
  if (options.title) {
    console.log(`Title: ${options.title}`);
  } else {
    console.log("No title provided. Opening editor...");
  }
}

