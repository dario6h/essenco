export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/static/"],
      },
    ],
    sitemap: "https://essenco.uk/sitemap.xml",
    host: "https://essenco.uk",
  };
}
