---
name: verify
description: Check a Hamba Kahle Roads change before showing it to Van, and check the live site after a merge. Use before calling any change ready, and again once it's merged.
---

# Verify a change

## 1. Run the tests

From the top folder of the repo:

```
node --test
```

- All must pass. "0 tests" means you're in the wrong folder.
- One marked "todo" may fail: it's a known fault. If your change fixes it, take out its `todo`.
- If you added a guide, run `node tests/save-search-listing.js`. Use `--replace` only if Van asked for a new title, description or address.
- If you fixed a bug, add a test that fails without your fix.

## 2. Read the changes

- Run `git diff origin/main --stat`. Only files you meant to change should be there. After a rebuild, open one changed guide in both directions.
- In `sitemap.xml`, only pages that changed should have a new date.
- Check new tolls, times and distances against their source. The tests only check that the site agrees with itself.

## 3. Look at the preview

Open the branch's Vercel preview at phone width (375 px), adding `?nostats=1` to the first address so your visit isn't counted. **It uses the live database, so never send a vote, report or feedback.**

- The homepage: plan a trip, such as Durban to Joburg.
- A guide you changed and its return trip, or `/guides/durban-to-johannesburg` if you changed none.
- `/tolls/` and one toll page.

On each one, look for:

- nothing cut off, overlapping or scrolling sideways
- text you can read and buttons you can tap
- the guide's words staying the same once the page has finished loading
- no errors in the browser's console

## 4. Show Van and wait for his yes

First run the `second-review` skill, unless it has already finished for this change (its own fixes don't count as new changes), so a second Claude has looked for problems. Add what it found. Security details go to Van privately, never in the pull request.

Give him the old and new lines, or the pull request for a bigger change. Say what you tested and what you didn't, such as a real phone. Don't merge until he says yes to this change.

## 5. After the merge

1. Wait until Vercel shows the new version as live.
2. Open the changed pages on hambakahleroads.co.za with `?nostats=1` and check the new lines are there.
3. Open one page you didn't change, and check it still works.
4. Update the HKR code map at its same link, with the new commit.
5. Tell Van what's live and what you checked.
