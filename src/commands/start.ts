import { ensureKoreDataBranch } from "../git/utils";

export async function startCommand(id: string) {
  console.log(`Starting ticket: ${id}`);
  
  await ensureKoreDataBranch();
  
  console.log(`Moving ticket ${id} to 'In Progress'...`);
  console.log(`Creating branch for ticket ${id}...`);
}

