const breakpoints = {
    mobileS: '320px',
    mobileL: '425px',
    tablet: '768px',
    laptop: '1024px',
    default: '1440px',
};

export const devices = {
    mobileS: `(max-width: ${breakpoints.mobileS})`,
    mobileL: `(max-width: ${breakpoints.mobileL})`,
    tablet: `(max-width: ${breakpoints.tablet})`,
    laptop: `(max-width: ${breakpoints.laptop})`,
    desktop: `(max-width: ${breakpoints.default})`,
};
