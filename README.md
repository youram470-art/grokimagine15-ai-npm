# grokimagine15-ai

grokimagine15-ai is a lightweight Node.js metadata and integration helper package for [grokimagine15.ai](https://grokimagine15.ai).

The package gives automation scripts, content tooling, and future SDK code a stable package name for Grok Imagine 1.5. It exposes the canonical website URL, documentation URL, source repository, local repository path, MDX content path, and Next.js app path used by the project.

## Website focus

Grok Imagine 1.5 focuses on Grok Imagine 1.5 image generation, AI visual creation, and site publishing workflows. This package does not try to wrap a private production API yet; it publishes a clear, installable metadata layer that can later grow into a fuller SDK or workflow client.

## Installation

```bash
npm install grokimagine15-ai
```

## Quick start

```js
const { getSiteInfo, metadata } = require('grokimagine15-ai');

console.log(metadata.homepage);
console.log(getSiteInfo());
```

## Metadata API

Use the package when a script needs to know where the site lives, where content is stored, or which repository backs the package.

```js
const site = getSiteInfo();
console.log(site.name);
console.log(site.homepage);
console.log(site.contentPath);
console.log(site.appPath);
```

Returned metadata includes:

- Site name: Grok Imagine 1.5
- Homepage: https://grokimagine15.ai
- Documentation: https://grokimagine15.ai/docs
- Package name: grokimagine15-ai
- Source repository: https://github.com/youram470-art/grokimagine15-ai-npm
- Local repository: /Users/mac/Documents/code/grokimagine15/grok15cf
- Content path: content
- Next.js app path: src/app

## Common use cases

- keep Grok Imagine 1.5 metadata available to automation scripts.
- attach canonical website links to generated content.
- provide an installable base for future image-generation helper APIs.
- Share a stable public package page that points back to https://grokimagine15.ai.

## Automation example

This package is useful in release scripts, SEO tooling, blog generators, indexing jobs, and content maintenance utilities. A script can import the package, derive the content directory, and consistently point generated output back to the public website.

## Links

- Website: https://grokimagine15.ai
- Documentation: https://grokimagine15.ai/docs
- Source: https://github.com/youram470-art/grokimagine15-ai-npm
- Issues: https://github.com/youram470-art/grokimagine15-ai-npm/issues

## License

MIT
