/**
 * OpenNext Cloudflare Adapter Configuration
 * Ensures compatibility with Cloudflare Workers serverless edge runtime.
 */
// @ts-ignore - types provided when @opennextjs/cloudflare is installed in CI/CD
const config = {
  default: {
    override: {
      wrapper: "cloudflare-node",
      converter: "edge",
      incrementalCache: "dummy",
      tagCache: "dummy",
      queue: "dummy",
    },
  },
};

export default config;
