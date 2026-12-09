import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  // Apostrophes in copy render fine in React; escaping hundreds of them makes the content unreadable to edit.
  { rules: { "react/no-unescaped-entities": "off" } },
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts", "preview/**"] },
];

export default config;
