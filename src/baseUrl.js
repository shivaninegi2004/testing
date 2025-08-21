// export const baseUrl = "http://3.222.206.52:3000";

export const baseUrlObj = {
  india: process.env.NEXT_PUBLIC_BASE_URL_INDIA,
  dubai: process.env.NEXT_PUBLIC_BASE_URL_DUBAI,
  HMAC_SECRET_KEY: process.env.NEXT_PUBLIC_HMAC_SECRET_KEY,
  panel_redirect_url: process.env.NEXT_PUBLIC_PANEL_REDIRECT_URL,
};
export let baseUrl = { baseUrl: process.env.NEXT_PUBLIC_BASE_URL_INDIA };
