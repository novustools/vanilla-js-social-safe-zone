# Vanilla JS Vertical Video Safe Zone Calculator

This repository contains the core, dependency-free JavaScript logic for calculating UI overlay bounding boxes and safe zones for 9:16 vertical videos. 

Built for developers building video editing tools, social media schedulers, or browser-based canvas editors who need to calculate exact pixel constraints to avoid text overlapping with platform UI elements (like buttons, captions, and profile icons).

For the full, interactive browser tool with visual drag-and-drop previews, opacity sliders, and crosshair grids, visit the [NovusTools Social Safe Zone Previewer](https://novustools.com/social-safe-zone/).

## Platform-Specific Safe Zones & Editor Guides
You can also preview precise UI constraints tailored to specific platforms and editing software:
* [TikTok Safe Zone](https://novustools.com/tiktok-safe-zone/)
* [Instagram Reels Safe Zone](https://novustools.com/instagram-reels-safe-zone/)
* [YouTube Shorts Safe Zone](https://novustools.com/youtube-shorts-safe-zone/)
* [CapCut Safe Zone Guides](https://novustools.com/capcut-safe-zone/)
* [Premiere Pro Safe Zone Guides](https://novustools.com/premiere-pro-safe-zone/)

## Usage
Simply pass your base resolution (e.g., 1080x1920) and target platform to the function to receive an object containing the exact safe viewing area coordinates and subtitle bounding boxes.
