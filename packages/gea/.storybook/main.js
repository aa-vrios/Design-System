/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  stories: ["../src/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: ["@storybook/addon-essentials", "@storybook/addon-a11y"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  docs: { autodocs: "tag" },
  // GitLab Pages corta (503/404) si una página dispara >~30 pedidos de golpe: menos chunks
  viteFinal: (viteConfig, { configType }) => {
    if (configType !== "PRODUCTION") return viteConfig;
    viteConfig.build ??= {};
    viteConfig.build.rollupOptions ??= {};
    viteConfig.build.rollupOptions.output = {
      ...viteConfig.build.rollupOptions.output,
      manualChunks: (id) => {
        // Aparte para que el barrel de íconos no arrastre 3,7 MB adentro de gea
        if (id.includes("node_modules/@mui/icons-material/")) return "mui-icons";
        if (id.includes("node_modules/axe-core/")) return undefined;
        if (id.includes("node_modules")) return "vendor";
        if (/\/src\/.*\.stories\.[jt]sx?$/.test(id)) return undefined;
        if (id.includes("/packages/gea/src/")) return "gea";
        return undefined;
      },
    };
    return viteConfig;
  },
};
export default config;
