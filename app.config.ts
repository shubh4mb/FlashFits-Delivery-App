import "dotenv/config";

export default ({ config }: { config: any }) => {
  return {
    ...config,
    extra: {
      ...config.extra,
      BACKEND_URL: process.env.BACKEND_URL || "https://api.theflashfits.com",
    },
  };
};  