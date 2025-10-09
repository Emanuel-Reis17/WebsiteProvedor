import { createGlobalStyle } from "styled-components";
import TASA from "./assets/fonts/TASAOrbiter-VariableFont_wght.ttf";
import Inter from "./assets/fonts/Inter-VariableFont_opsz,wght.ttf";

const GlobalStyle = createGlobalStyle`
    @font-face {
        font-family: 'TASA Orbiter';
        src: url(${TASA});
    }

    @font-face {
        font-family: 'Inter';
        src: local('Inter') url(${Inter});
    }

    * {
        font-family: var(--font-inter);
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    :root {
        // Colors
        --color-true-blue: #0466c8ff;
        --color-sapphire: #0353a4ff;
        --color-yale-blue: #023e7dff;
        --color-oxford-blue: #002855ff;
        --color-oxford-blue-2: #001845ff;
        --color-oxford-blue-3: #001233ff;
        --color-delft-blue: #33415cff;
        --color-paynes-gray: #5c677dff;
        --color-slate-gray: #7d8597ff;
        --color-cool-gray: #979dacff;

        --color-black: #000814;

        // Fonts
        --font-inter: 'Inter';
        --font-tasa: 'TASA Orbiter';
    }

    a {
        text-decoration: none;
    }

    ul {
        list-style: none;
    }
`;

export default GlobalStyle;
