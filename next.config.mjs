/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingIncludes: {
    "/chosen-family/vault": ["./private/chosen-family/**/*"],
    "/api/chosen-family/auth/login": ["./private/chosen-family/**/*"],
    "/api/chosen-family/auth/session": ["./private/chosen-family/**/*"],
    "/api/chosen-family/media/[id]": ["./private/chosen-family/**/*"],
  },
};

export default nextConfig;
