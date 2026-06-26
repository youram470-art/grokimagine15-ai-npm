const metadata = {
  name: "Grok Imagine 1.5",
  domain: "grokimagine15.ai",
  homepage: "https://grokimagine15.ai",
  documentation: "https://grokimagine15.ai/docs",
  packageName: "grokimagine15-ai",
  repository: "https://github.com/youram470-art/grokimagine15-ai-npm",
  localRepository: "/Users/mac/Documents/code/grokimagine15/grok15cf",
  contentPath: "content",
  appPath: "src/app",
  focus: "Grok Imagine 1.5 image generation, AI visual creation, and site publishing workflows",
};

function hello() {
  return `hello from grokimagine15.ai`;
}

function getSiteInfo() {
  return { ...metadata };
}

module.exports = {
  metadata,
  hello,
  getSiteInfo,
};
