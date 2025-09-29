import {hex2hsv, hsv2hex} from '../../tw-color-utils';

const blockColors = {
    motion: {
        primary: '#0D1B2A',
        secondary: '#415A77',
        tertiary: '#4EA8DE',
        quaternary: '#4EA8DE'
    },
    looks: {
        primary: '#1B263B',
        secondary: '#415A77',
        tertiary: '#9966FF',
        quaternary: '#9966FF'
    },
    sounds: {
        primary: '#1B263B',
        secondary: '#415A77',
        tertiary: '#CF63CF',
        quaternary: '#CF63CF'
    },
    control: {
        primary: '#1B263B',
        secondary: '#415A77',
        tertiary: '#FFB703',
        quaternary: '#FFB703'
    },
    event: {
        primary: '#1B263B',
        secondary: '#415A77',
        tertiary: '#FFBF00',
        quaternary: '#FFBF00'
    },
    sensing: {
        primary: '#0D1B2A',
        secondary: '#415A77',
        tertiary: '#4EA8DE',
        quaternary: '#4EA8DE'
    },
    pen: {
        primary: '#1B263B',
        secondary: '#415A77',
        tertiary: '#38B000',
        quaternary: '#38B000'
    },
    operators: {
        primary: '#1B263B',
        secondary: '#415A77',
        tertiary: '#38B000',
        quaternary: '#38B000'
    },
    data: {
        primary: '#1B263B',
        secondary: '#415A77',
        tertiary: '#FFB703',
        quaternary: '#FFB703'
    },
    data_lists: {
        primary: '#1B263B',
        secondary: '#415A77',
        tertiary: '#FF661A',
        quaternary: '#FF661A'
    },
    more: {
        primary: '#1B263B',
        secondary: '#415A77',
        tertiary: '#FF6680',
        quaternary: '#FF6680'
    },
    addons: {
        primary: '#0D1B2A',
        secondary: '#415A77',
        tertiary: '#4EA8DE',
        quaternary: '#4EA8DE'
    },
    text: '#E0E1DD',              // Off-White - Text Primary
    textFieldText: '#E0E1DD',     // Off-White
    textField: '#415A77',         // Steel Blue
    menuHover: 'rgba(224, 225, 221, 0.3)'  // Off-White with transparency
};

const extensions = {};

const customExtensionColors = {
    primary: primary => {
        const hsv = hex2hsv(primary);
        hsv[2] = Math.max(hsv[2] - 70, 20);
        return hsv2hex(hsv);
    },
    secondary: () => '#415A77',   // Steel Blue
    tertiary: primary => primary,
    quaternary: primary => primary,
    categoryIconBackground: primary => customExtensionColors.primary(primary),
    categoryIconBorder: primary => customExtensionColors.tertiary(primary)
};

export {
    blockColors,
    extensions,
    customExtensionColors
};