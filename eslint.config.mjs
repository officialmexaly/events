import nextConfig from "eslint-config-next";

const eslintConfig = [
  ...nextConfig,
  {
    ignores: [".next/**", "node_modules/**", "app/_designSystem/**/*.js"],
  },
];

export default eslintConfig;
