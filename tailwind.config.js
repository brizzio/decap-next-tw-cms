const colors = require("tailwindcss/colors");
const defaultTheme = require("tailwindcss/defaultTheme");
const { mtConfig } = require("@material-tailwind/react");

module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./node_modules/@material-tailwind/react/**/*.{js,ts,jsx,tsx}", // Include Material Tailwind components
    ],
    theme: {
        extend: {
            fontFamily: {
                inter: ["var(--font-inter)", "sans-serif"], // Use the variable
                sans: ["Inter", ...defaultTheme.fontFamily.sans], // Consolidate sans and Inter into one entry
            },
            backgroundImage: {
                "grid-pattern":
                    "linear-gradient(to bottom, theme('colors.neutral.950 / 0%'), theme('colors.neutral.950 / 100%')), url('/images/noise.png')",
            },
            colors: {
                neutral: colors.neutral,
                primary: "#2bdcd2",
            },
        },
    },
    daisyui: {
        themes: [
            {
                lofi: {
                    ...require("daisyui/src/theming/themes")["lofi"],
                    primary: "#2bdcd2",
                    "primary-content": "#171717",
                    secondary: "#016968",
                    info: "#2bdcd2",
                    "info-content": "#171717",
                },
            },
        ],
    },
    plugins: [
        require("daisyui"), // For DaisyUI components
        mtConfig, // Add the mtConfig plugin for Material Tailwind
    ],
};
