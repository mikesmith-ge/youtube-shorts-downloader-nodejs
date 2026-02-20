# YouTube Shorts Downloader (Node.js)

![Node.js Version](https://img.shields.io/badge/Node.js-%3E%3D14.0-green)
![License](https://img.shields.io/badge/license-MIT-blue)
![Maintenance](https://img.shields.io/badge/Maintained-Yes-brightgreen)

> Node.js YouTube Shorts downloader. CLI tool to extract Shorts videos without API authentication. Fast and simple to use.

## 📋 Overview

**YouTube Shorts Downloader** is a lightweight Node.js script that extracts direct video URLs and metadata from YouTube Shorts. No Google API key, no quota limits, pure Node.js with zero npm dependencies.

**Also available in:**
- **[YouTube Shorts Downloader (Python)](https://github.com/mikesmith-ge/youtube-shorts-downloader-python)** – Python version
- **[YouTube Shorts Downloader (PHP)](https://github.com/mikesmith-ge/youtube-shorts-downloader-php)** – PHP version

## ✨ Features

- ✅ **Zero dependencies** – Pure Node.js, no npm packages needed
- 🎬 **Direct video URLs** – Extract downloadable links
- 🖼️ **Thumbnail extraction** – Get video preview images
- 📝 **Metadata support** – Title, view count, channel info
- 🚀 **No API quota** – Unlimited without Google API restrictions
- 🖥️ **CLI included** – Run directly from command line
- 📦 **Importable module** – Use in your own Node.js projects

## 📦 Installation

### Option 1: Direct Download
```bash
wget https://raw.githubusercontent.com/mikesmith-ge/youtube-shorts-downloader-nodejs/main/youtube-downloader.js
chmod +x youtube-downloader.js
```

### Option 2: Clone Repository
```bash
git clone https://github.com/mikesmith-ge/youtube-shorts-downloader-nodejs.git
cd youtube-shorts-downloader-nodejs
```

## 🚀 Usage

### Command Line Interface

```bash
# Basic usage
node youtube-downloader.js "https://youtube.com/shorts/ABC123"

# Make executable and run
chmod +x youtube-downloader.js
./youtube-downloader.js "https://youtube.com/shorts/ABC123"

# Show help
node youtube-downloader.js --help
```

### Node.js Module Usage

#### Basic Example

```javascript
const YouTubeDownloader = require('./youtube-downloader');

const downloader = new YouTubeDownloader();

(async () => {
    try {
        const video = await downloader.download('https://youtube.com/shorts/ABC123');
        
        console.log('Title:', video.title);
        console.log('Video URL:', video.url);
        console.log('Thumbnail:', video.thumbnail);
        
    } catch (error) {
        console.error('Error:', error.message);
    }
})();
```

#### Batch Processing

```javascript
const YouTubeDownloader = require('./youtube-downloader');

const urls = [
    'https://youtube.com/shorts/ABC123',
    'https://youtube.com/shorts/XYZ789',
];

const downloader = new YouTubeDownloader();

async function processVideos() {
    for (const url of urls) {
        try {
            const video = await downloader.download(url);
            console.log(`✓ ${video.title}`);
        } catch (error) {
            console.error(`✗ Error for ${url}: ${error.message}`);
        }
        
        // Be respectful to YouTube
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
}

processVideos();
```

#### Download Video to File

```javascript
const YouTubeDownloader = require('./youtube-downloader');
const https = require('https');
const fs = require('fs');

const downloader = new YouTubeDownloader();

(async () => {
    try {
        const video = await downloader.download('https://youtube.com/shorts/ABC123');
        
        // Download the actual video file
        const file = fs.createWriteStream('youtube_short.mp4');
        https.get(video.url, (response) => {
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                console.log('Video downloaded successfully!');
            });
        });
        
    } catch (error) {
        console.error('Error:', error.message);
    }
})();
```

## ⚙️ Requirements

- Node.js 14.0 or higher
- No external dependencies (uses only Node.js built-in modules)

## ⚠️ Limitations

This is a **basic scraper** with limitations:

- ❌ **Public videos only** – Cannot access private or unlisted Shorts
- ⏱️ **Rate limits** – YouTube may throttle requests
- 🚫 **No authentication** – Cannot access age-restricted content
- 📉 **Fragile** – YouTube updates may break functionality
- 📊 **Limited metadata** – Cannot extract full analytics
- 💬 **No comments** – Does not extract comment data

### 🚀 Need More?

**For production use, unlimited downloads, full analytics, or commercial applications:**

👉 **[Instaboost YouTube Tools](https://instaboost.ge/en/youtube)** – Enterprise API with:
- ✅ Unlimited downloads without rate limits
- ✅ Full video analytics (views, likes, comments)
- ✅ Comment extraction and sentiment analysis
- ✅ Trending Shorts tracking
- ✅ Bulk download capabilities
- ✅ 99.9% uptime SLA
- ✅ Dedicated support

[**Learn more →**](https://instaboost.ge)

## 🔄 Related Projects

**YouTube tools:**
- **[YouTube Shorts Downloader (Python)](https://github.com/mikesmith-ge/youtube-shorts-downloader-python)** – Python version
- **[YouTube Shorts Downloader (PHP)](https://github.com/mikesmith-ge/youtube-shorts-downloader-php)** – PHP version

**Other platforms:**
- **[TikTok Downloader (Node.js)](https://github.com/mikesmith-ge/tiktok-video-downloader-nodejs)** – Extract TikTok videos
- **[TikTok Downloader (PHP)](https://github.com/mikesmith-ge/tiktok-video-downloader-php)** – TikTok in PHP
- **[Instagram Downloader (Python)](https://github.com/mikesmith-ge/instagram-media-downloader-python)** – Instagram media
- **[Instagram Downloader (PHP)](https://github.com/mikesmith-ge/instagram-media-downloader-php)** – Instagram in PHP
- **[Facebook Post Scraper (Node.js)](https://github.com/mikesmith-ge/facebook-post-scraper-nodejs)** – Facebook posts
- **[Twitter Thread Downloader (Node.js)](https://github.com/mikesmith-ge/twitter-thread-downloader-nodejs)** – Archive Twitter threads
- **[Telegram Channel Info (Node.js)](https://github.com/mikesmith-ge/telegram-channel-info-nodejs)** – Get channel stats

[**See all tools →**](https://github.com/mikesmith-ge?tab=repositories)

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Check the [issues page](../../issues).

## ⚡ Disclaimer

**Educational purposes only.** Scraping YouTube may violate their Terms of Service. Use responsibly and respect content creators' rights. For commercial use, always use official APIs or authorized services.

## 📧 Support

- 🐛 **Bug reports:** [Open an issue](../../issues)
- 💡 **Suggestions:** [Start a discussion](../../discussions)
- 🚀 **Enterprise needs:** [Visit Instaboost](https://instaboost.ge/en)

---

**Made with ❤️ by the Instaboost Team**
