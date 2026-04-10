export async function runAutomation(taskName = 'heartbeat') {
  return { taskName, status: 'queued', queuedAt: new Date().toISOString() };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runAutomation('daily-check').then((result) => console.log(result));
}
