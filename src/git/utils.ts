import { simpleGit, type SimpleGit } from "simple-git";

let git: SimpleGit | null = null;

function getGit(): SimpleGit {
  if (!git) {
    git = simpleGit();
  }
  return git;
}

export async function ensureKoreDataBranch(): Promise<void> {
  const git = getGit();
  
  try {
    const branches = await git.branchLocal();
    if (!branches.all.includes("kore-data")) {
      await git.checkout(["--orphan", "kore-data"]);
      await git.reset(["--hard"]);
      console.log("Created kore-data branch");
    }
  } catch (error) {
    console.error("Error ensuring kore-data branch:", error);
    throw error;
  }
}

export async function getProjectInfo() {
  const git = getGit();
  
  try {
    const remotes = await git.getRemotes(true);
    const config = await git.listConfig();
    
    return {
      remotes,
      config,
    };
  } catch (error) {
    console.error("Error getting project info:", error);
    throw error;
  }
}

