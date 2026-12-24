export const APP_NAME = "NeAvito";

const GATEWAY_HOST = import.meta.env.VITE_GATEWAY_URL;

export const BANNER_API = `${GATEWAY_HOST}/api/banner`;
export const CATEGORY_API = `${GATEWAY_HOST}/api/category`;
export const MINIO = `${GATEWAY_HOST}/api/s3`;
export const CHAT_API = `${GATEWAY_HOST}/api/chat`;
export const USER_API = `${GATEWAY_HOST}/api/user`;