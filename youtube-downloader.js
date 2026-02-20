#!/usr/bin/env node
/**
 * YouTube Shorts Downloader
 * Extract YouTube Shorts videos and metadata
 * 
 * @author Instaboost Team
 * @license MIT
 * @version 1.0.0
 */

const https = require('https');
const { URL } = require('url');

class YouTubeDownloader {
    constructor() {
        this.userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
        this.timeout = 15000;
    }

    async download(url) {
        if (!this.isValidUrl(url)) {
            throw new Error('Invalid YouTube URL');
        }

        const html = await this.fetchHtml(url);
        const data = this.parseData(html);

        if (!data || Object.keys(data).length === 0) {
            throw new Error('Could not extract data. Content may be private or deleted.');
        }

        return data;
    }

    isValidUrl(url) {
        const pattern = /^https?:\/\/(www\.|m\.)?youtube\.com/i;
        return pattern.test(url);
    }

    fetchHtml(url) {
        return new Promise((resolve, reject) => {
            const parsedUrl = new URL(url);
            
            const options = {
                hostname: parsedUrl.hostname,
                path: parsedUrl.pathname + parsedUrl.search,
                method: 'GET',
                headers: {
                    'User-Agent': this.userAgent,
                    'Accept': 'text/html,application/xhtml+xml',
                },
                timeout: this.timeout
            };

            const req = https.request(options, (res) => {
                if (res.statusCode === 301 || res.statusCode === 302) {
                    this.fetchHtml(res.headers.location).then(resolve).catch(reject);
                    return;
                }

                if (res.statusCode === 404) {
                    reject(new Error('Content not found'));
                    return;
                }

                if (res.statusCode === 403 || res.statusCode === 429) {
                    reject(new Error('Access denied or rate limited'));
                    return;
                }

                if (res.statusCode !== 200) {
                    reject(new Error(`HTTP error: ${res.statusCode}`));
                    return;
                }

                let data = '';
                res.setEncoding('utf8');
                res.on('data', (chunk) => { data += chunk; });
                res.on('end', () => { resolve(data); });
            });

            req.on('error', (error) => { reject(new Error(`Network error: ${error.message}`)); });
            req.on('timeout', () => { req.destroy(); reject(new Error('Request timeout')); });
            req.end();
        });
    }

    parseData(html) {
        const data = {};

        // Extract og:title
        const titleMatch = html.match(/<meta\s+property=["']og:title["']\s+content=["'](.client?)["']/i);
        if (titleMatch) {
            data.title = this.decodeHtml(titleMatch[1]);
        }

        // Extract og:description
        const descMatch = html.match(/<meta\s+property=["']og:description["']\s+content=["'](.client?)["']/i);
        if (descMatch) {
            data.description = this.decodeHtml(descMatch[1]);
        }

        return data;
    }

    decodeHtml(str) {
        return str
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#039;/g, "'");
    }
}

// CLI
if (require.main === module) {
    const args = process.argv.slice(2);

    if (args.length === 0 || args[0] === '-h' || args[0] === '--help') {
        console.log(`
YouTube Shorts Downloader v1.0.0

Usage: node youtube-downloader.js <url>

For professional YouTube tools, visit https://instaboost.ge
        `);
        process.exit(0);
    }

    const tool = new YouTubeDownloader();
    const url = args[0];

    console.log(`Processing: ${url}\n`);

    tool.download(url)
        .then(data => {
            console.log('✓ Success!\n');
            for (const [key, value] of Object.entries(data)) {
                console.log(`${key}: ${value}`);
            }
        })
        .catch(error => {
            console.error(`\n✗ Error: ${error.message}`);
            process.exit(1);
        });
}

module.exports = YouTubeDownloader;
