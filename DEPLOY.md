# How to Publish Your Dino Game to GitHub

Follow these steps to put your game online so anyone can play it!

## Step 1: Initialize Git
**I have already done this for you!** Your project is now a Git repository with all files committed.


## Step 2: Create a Repository on GitHub
1. Go to [github.com](https://github.com) and log in.
2. Click the **+** icon in the top right and select **New repository**.
3. Name it `dino-game` (or whatever you like).
4. Make sure it is **Public**.
5. Click **Create repository**.

## Step 3: Push Your Code
Copy the commands shown on the GitHub page under "…or push an existing repository from the command line". They will look like this:
```bash
git remote add origin https://github.com/YOUR_USERNAME/dino-game.git
git branch -M main
git push -u origin main
```
*Replace `YOUR_USERNAME` with your actual GitHub username.*

## Step 4: Enable GitHub Pages
1. Go to your repository settings on GitHub.
2. Click on **Pages** in the left sidebar.
3. Under **Source**, select `Deploy from a branch`.
4. Under **Branch**, select `main` and `/ (root)`.
5. Click **Save**.

## Step 5: Play!
Wait a minute or two, and GitHub will give you a link (usually `https://YOUR_USERNAME.github.io/dino-game/`). Share this link with your friends!
