import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Amplify sets these two for `aws amplifygen3 local run` and for every deploy.
  // Both are safe in browser code: the publishable key only lets a browser talk
  // to the backend, and row level security decides what each user can see.
  env: {
    AMPLIFY_BACKEND_URL: process.env.AMPLIFY_BACKEND_URL,
    AMPLIFY_BACKEND_PUBLISHABLE_KEY: process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
