import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    light: "#f0f7ff",
                    DEFAULT: "#118cd2",
                    dark: "#0c74b0",
                    deeper: "#0d4c71",
                },
            },
            borderRadius: {
                "4xl": "2rem",
            },
            boxShadow: {
                card: "0 4px 20px rgba(17, 140, 210, 0.08)",
                "card-hover": "0 20px 50px rgba(0, 0, 0, 0.12)",
            },
        },
    },
    plugins: [],
};

export default config;
