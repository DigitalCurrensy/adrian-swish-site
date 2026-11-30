import type { NextConfig } from "next";
import { redirects, securityHeaders } from "./lib/public-surface";

const nextConfig: NextConfig = {
  async redirects() {
    // Vol. 13 says the letter lives at adrianswish.xyz/valueandcompute.
    // Temporary (307) so this path can become a letter index later.
    return redirects();
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders(),
      },
    ];
  },
};

export default nextConfig;
