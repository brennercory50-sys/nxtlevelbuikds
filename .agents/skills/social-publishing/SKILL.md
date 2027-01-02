---
name: social-publishing
description: Schedule, verify, repair and refill organic posts in Buffer (Builds) and Metricool (Screening). Use when the task concerns social scheduling, queues, stuck drafts or monthly refills.
---

# Publish organic social posts without drafts getting stuck

Covers social media automation, content scheduling, platform-specific optimization, publishing verification, duplicate prevention, budget protection and error recovery.

## Ground truth
- NXT Level Builds publishes from Buffer. Free plan: 3 channels, 10 scheduled posts per channel.
- NXT Level Screening publishes from Metricool. Free plan: 20 published posts a month across all its networks, one brand.
- Both accounts run on New York time.
- A month's posts live in `marketing/social/<YYYY-MM>/posts.json` with their images beside it. That file is the plan; the live queue is the truth.

## Procedure
1. Read both live queues first: scheduled, drafts, sent, failed. Never work from memory or a previous report.
2. Keep spend at zero. No upgrades, trials, boosts, ads or paid generation. If a limit blocks a post, move the post.
3. Build `posts.json` with one release every three days per business. Each post has an objective, network, date, time, caption, image and link.
4. Check for duplicates: no two posts on one network share an opening line, image or date, and nothing repeats a post sent in the last 30 days.
5. Commit the media, push the branch, and load it by full commit id so a later change cannot alter a scheduled image.
6. Schedule each post. Before pressing Schedule compare the composer with `posts.json`: account, caption, date, time, image, link button. Stop on any mismatch.
7. In Metricool choose Schedule from the arrow beside "Save as draft". For Instagram also turn Auto publish on. A draft never publishes by itself; that is how six posts were missed in December 2026.
8. In Buffer leave Instagram on Automatic, not Notify Me.
9. Platform shapes: 4:5 images (1080x1350) for Facebook and Instagram, 4:3 for Google, 9:16 video for reels. No phone number in the text of a Google post; Google can reject it.
10. Reload both planners and count again. Scheduled count per channel must equal `posts.json`, with no planned post left as a draft.

## Error recovery
- Missing post after saving: search the planner for its first line before trying again, so a retry does not create a twin.
- Failed post: read the reason, fix the media or reconnect the account, reschedule to the next free slot, and record it.
- Expired connection: only the owner can sign in again. Say so and keep the other channels running.

## Refill
Refill when a channel has three or fewer posts left, and at least five days before the last scheduled date. Read results first, then repeat what earned calls, messages and quote requests.

## Acceptance criteria
Live counts match the plan, every planned post shows as scheduled with media, dates are right in New York time, no duplicates, limits respected, spend $0.

## Evidence
Record counts and screenshots from the live planners. Report drafted, scheduled and published separately. Do not represent a planned check as passed.
