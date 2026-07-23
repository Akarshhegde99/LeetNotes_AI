# LeetNotes AI — Extension Deployment & Custom Icon Guide

![LeetNotes AI Icon Logo](file:///C:/Users/akars/.gemini/antigravity-ide/brain/65ddd249-19ec-4e38-ae31-540a37aa573d/leetnotes_icon_logo_1784608921132.png)

A custom high-resolution logo has been generated and auto-sized into 16x16, 48x48, and 128x128 icons for Chrome.

---

## 1. How to Make the Extension Available in Chrome

### Option A: Local Use (Unpacked Extension) — Best for Personal Use
1. Open Google Chrome and go to `chrome://extensions/`.
2. Turn on **Developer mode** (top-right toggle switch).
3. Click **"Load unpacked"**.
4. Select the build directory:  
   `C:\Users\akars\Desktop\AI Projects\LeetNotes\extension\dist`
5. Click the puzzle icon 🧩 in Chrome's top right toolbar and click the **Pin** icon next to **LeetNotes AI**.
6. Whenever you want to use it, just open any LeetCode problem page and click the pinned logo!

---

### Option B: Publish to Chrome Web Store — Best for Public Distribution
1. **Create a ZIP distribution file**:
   Zip all contents inside `C:\Users\akars\Desktop\AI Projects\LeetNotes\extension\dist`.
2. **Go to Chrome Web Developer Dashboard**:
   [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole/)
3. Pay the one-time $5 developer account fee (if not already registered).
4. Click **"New Item"** and upload your ZIP file.
5. Fill in the store listing:
   - **Name**: LeetNotes AI
   - **Description**: Generate AI revision notes for LeetCode problems with one click.
   - **Icon**: Upload `icon128.png` (from `extension/icons/icon128.png`).
6. Submit for review. (Usually approved within 24–48 hours).

---

## 2. Updated Extension Build Assets
The generated icon assets are compiled inside `extension/dist/icons/`:
- `icon16.png` (Toolbar favicon)
- `icon48.png` (Extension management page)
- `icon128.png` (Chrome Web Store & install dialog)
