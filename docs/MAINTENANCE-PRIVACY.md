# Maintenance, backup and privacy

## Weekly (10 minutes)
- Dashboard: read messages, approve or reject comments, check support entries against your bank/UPI statement and mark verified.
- Export CSV of messages, subscribers and support records; save in a private, encrypted folder.

## Monthly
- Blogger: Settings > Back up content; Theme > Backup.
- Check AI usage and cost in your Anthropic and Cloudflare dashboards; review a few AI conversations' topics only via your own test questions (the Worker stores no chat text).
- Update `persona.js` with new approved facts; redeploy.

## Restore
- Blog: Settings > Manage blog > Restore content; Theme > Restore.
- Database: Supabase free tier has no automatic backups, so CSV exports are your backup; consider the paid plan with daily backups once real supporter data exists.

## Privacy rules built in
- Visitors cannot read any private table; contact, newsletter and diya go only through the Worker.
- The Worker stores only a salted hash of IP addresses for rate limits and logs no message content.
- Consent is required for contact and newsletter; subscribers can be unsubscribed or deleted in the dashboard.
- The AI is instructed never to state or confirm any civil name or private detail, and to say it is an AI.

## Deleting someone's data (on request)
Dashboard: delete their rows in messages, subscribers, support and comments. Members can delete their own comments and favourites.

## Key hygiene
- Never paste the Supabase service key, Anthropic key or Worker secrets into web pages, chats or GitHub. If one leaks, rotate it immediately in its dashboard and run `wrangler secret put` again.
- Check public repositories and image links for your civil name before launch.

## AI provider and privacy
- Default is Google Gemini on the free tier. Google states free-tier data may be used to improve its products, so visitors are told not to share private details in the chat. The Worker stores no chat text.
- Free-tier limits are low and change without notice; when exceeded, the chat says it is busy. Billing on the same key lifts limits and stops product-improvement use.
- If a key is ever pasted into a chat, email or repository, delete it in its console immediately and create a new one.
