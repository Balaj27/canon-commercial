const emailDevPort = process.env.INVESTOR_EMAIL_LOCAL_DEV_PORT;

export default {
  output: "export",
  distDir: emailDevPort ? `.next-email/${emailDevPort}` : undefined,
  trailingSlash: true,
  devIndicators: false,
  images: { unoptimized: true },
};
