/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The CSV files in /data are read at runtime via a dynamically-built
  // path (path.join(process.cwd(), "data", fileName)), which Next's
  // automatic file-tracing can miss when bundling serverless functions.
  // Force-include the data folder for every API route so the CSVs are
  // always present in the deployed Vercel function.
  outputFileTracingIncludes: {
    "app/api/**/*": ["./data/**"],
  },
};

module.exports = nextConfig;
