/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingIncludes: {
    "/api/chosen-family/media/[id]": ["./private/chosen-family/**/*"],
  },
};

export default nextConfig;
