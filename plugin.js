// Titles for Slack tasks and labels for tasks from Claude Sonnet, through Studio. `prompt` is what Trotzdem asks its own model.
const asks = (most, refused) => async ({ ask, prompt }) => {
  const [system, ...messages] = prompt;
  const { text, stop } = await ask({
    system: system.content,
    messages: messages.map(({ role, content }) => ({ role, text: content })),
    max_output_tokens: most,
  });
  if (stop === 'refused') throw new Error(refused);
  return text;
};
export const title = asks(200, 'Claude didn’t want to write this title.');
// JSON as text, which Trotzdem reads and checks.
export const suggest = asks(300, 'Claude didn’t want to suggest labels for this task.');
