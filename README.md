# trotzdem-studio

A plugin for [Trotzdem](https://github.com/benpeter/trotzdem-app): Claude Sonnet writes the titles of the tasks you make from Slack with `⌥⌘]` and, if you turn that on, suggests labels for the task you select, through Studio, an app Adobe uses internally, on your Mac. It needs Trotzdem 1.11 or later and Studio 1.5 or later, signed in with your Adobe account.

When Studio is closed or signed out, or has no title within 10 seconds, the model on your Mac writes the title, as without the plugin. The suggestions from your Mac stay when Claude has none. The plugin's page in the settings then says why.

## Add it

1. In Trotzdem, open the settings (`⌘,`), go to Plugins and press `⏎` on "Add a plugin".
2. Type `benpeter/trotzdem-studio`.
3. Read what it may do and what happens to your data, then press `⏎`.
4. Press `⏎` on "Ask Studio to allow Trotzdem" and choose Allow in Studio.

## Suggest labels

This is off at first. On the plugin's page in Trotzdem, press `⏎` on "Suggest labels with Claude Sonnet via Studio", read what leaves your Mac, then press `⏎` again.

When a task has been selected for a second, Claude's suggestions come behind the ones from your Mac, on the keys `4` to `0`. The next time you select the task, Claude's come first. Trotzdem keeps the answer until the text of the task changes, for 30 days at most, and asks at most 300 times a day.

Turning it off deletes the kept answers.

To stop the plugin, turn it off or remove it in Trotzdem. In Studio you can take the permission back in Settings › Privacy & data.

## What happens to the data

Trotzdem shows this before you add the plugin, and on the plugin's page under Privacy. The text is in `privacy` in `trotzdem.json`. When an update changes it, Trotzdem shows the new text before it installs the update.

Studio allows 20 questions a minute and 500 a day for each app. Titles and suggestions share that. The plugin asks the first model Studio offers, which is Claude Sonnet 5.6 in Studio 1.5.13.
How plugins work is in [Trotzdem's docs](https://github.com/benpeter/trotzdem-app/blob/main/docs/plugins.md).
