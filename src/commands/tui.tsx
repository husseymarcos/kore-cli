import { render, Text, Box } from "ink";

export function tuiCommand() {
  const { unmount } = render(
    <Box flexDirection="column" padding={1}>
      <Text bold color="cyan">
        Kore - Project Management
      </Text>
      <Text>Welcome to the Kanban board!</Text>
      <Text>Press Ctrl+C to exit</Text>
    </Box>
  );

  process.on("SIGINT", () => {
    unmount();
    process.exit(0);
  });
}

