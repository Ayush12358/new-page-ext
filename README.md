# Focus Dashboard

A premium Multi-Pane New Tab Chrome Extension designed for high efficiency and minimal load times.

## Overview

Focus Dashboard overrides your default Chrome New Tab page with a beautiful, dark-themed dashboard that hosts multiple websites side-by-side. By default, it loads your **Starred Google Tasks** and **Google Keep**, but it is fully customizable to include any number of panes.

## Features

- **Multi-Pane Dashboard**: Add as many side-by-side windows as you need.
- **Universal Iframe Bypass**: High-performance networking rules strip `X-Frame-Options`, `CSP`, and `Fetch Metadata` headers, allowing almost any site to be embedded.
- **Dynamic Customization**: A sleek top bar gear icon lets you add, remove, and update pane URLs on the fly.
- **12-Hour Clock**: Real-time clock in a clean 12-hour format.
- **Optimized Performance**: Includes resource preconnecting and skeleton loading states for a smooth perceived experience.
- **Modern UI**: Built with Tailwind CSS 4, featuring glassmorphism and a strictly dark-mode aesthetic.

## Getting Started

1. Download or clone this repository.
2. Open Chrome and navigate to `chrome://extensions`.
3. Enable **Developer Mode** (top right).
4. Click **Load Unpacked** and select the folder containing these files.
5. Open a **New Tab**!

## Project Structure

- `manifest.json`: Extension configuration (Manifest V3).
- `net_rules.json`: Advanced `declarativeNetRequest` rules for header modification.
- `index.html`: Main dashboard layout and container.
- `main.js`: Core logic for dynamic rendering, storage, and the clock.
- `index.css`: Tailwind source styling.
- `dist/output.css`: Compiled CSS distribution.

## License

This project is licensed under the [Apache 2.0 License](LICENSE).

## Credits

Developed by **Ayush Maurya**. 