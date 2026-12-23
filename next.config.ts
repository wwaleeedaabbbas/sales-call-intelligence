import type { NextConfig } from "next";
const nextConfig:NextConfig={
  experimental:{cpus:2},
  poweredByHeader:false,
  // The public site serves this demo at pixelaisolutions.com/sales-call-intelligence/ through a pass-through that strips the prefix.
  assetPrefix:'/sales-call-intelligence',
  // The private demo-call action reads this recording from disk at runtime.
  outputFileTracingIncludes:{'/calls/new':['./sample-calls/*.wav']},
};
export default nextConfig;
