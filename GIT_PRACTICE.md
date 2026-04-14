# LifeOps — Advanced Git Practice

This guide provides a hands-on walkthrough for common professional Git workflows using your LifeOps repository.

## 🌳 Workflow 1: Feature Branching (The Standard)

Always work on a branch. Never commit directly to `main`.

```powershell
# 1. Create and switch to a new branch
git checkout -b feat/ai-sentiment

# 2. Make your changes...
# (Already done in this session!)

# 3. Stage and commit
git add .
git commit -m "feat: Add local AI sentiment analysis to backend"

# 4. Push branch to GitHub
git push origin feat/ai-sentiment
```
*Go to GitHub and open a Pull Request (PR) from `feat/ai-sentiment` to `main`.*

---

## 🔄 Workflow 2: Keeping Clean with Rebase

Avoid "Merge Commits" when your feature branch falls behind `main`.

```powershell
# 1. Switch to main and get latest
git checkout main
git pull origin main

# 2. Switch back to your feature
git checkout feat/ai-sentiment

# 3. Replay your changes ON TOP of the latest main
git rebase main

# 4. If conflicts occur, resolve them and:
git add <resolved-files>
git rebase --continue
```

---

## 📦 Workflow 3: The "Quick Fix" (Stashing)

Scenario: You're halfway through a feature, but need to fix a bug on `main` immediately.

```powershell
# 1. Save your messy work to a temporary shelf
git stash

# 2. Switch and fix bug
git checkout main
# ... fix bug ...
git add .
git commit -m "fix: Resolve critical crash"
git push origin main

# 3. Go back to your feature and get your work back
git checkout feat/my-long-feature
git stash pop
```

---

## 🕵️ Workflow 4: Interactive Commit Cleanup (Squashing)

Before push, combine small "oops" commits into one clean feature commit.

```powershell
# 1. Look at last 3 commits
git rebase -i HEAD~3
```
*In the editor that opens, change `pick` to `squash` (or `s`) for the commits you want to merge into the previous one.*

---

## 🗑️ Cleanup

Once a branch is merged on GitHub:

```powershell
git checkout main
git pull origin main
git branch -d feat/ai-sentiment  # Delete local branch
git remote prune origin         # Clean up old remote references
```
