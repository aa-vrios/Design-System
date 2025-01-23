export interface BannerStyles {
  textColor: string;
  colorBg: string;
  ctaColor: string;
  ctaBg: string;
  countdownInherited: string;
  countdownColor: string;
  countdownBg: string;
}

export const getBannerStyles = (mode: 'default' | 'urgent'): BannerStyles => {
  switch (mode) {
    case 'urgent':
      return {
        textColor: '#000',
        colorBg: '#FDD835',
        ctaColor: '#fff',
        ctaBg:
          'linear-gradient(90deg, rgba(44,208,246,1) 0%, rgba(129,49,193,1) 75%)',
        countdownInherited: '#FDD835',
        countdownColor: '#000',
        countdownBg: '#FBC02D',
      };
    default:
      return {
        textColor: '#fff',
        colorBg:
          'linear-gradient(90deg, rgba(44,208,246,1) 0%, rgba(129,49,193,1) 100%)',
        ctaColor: '#000',
        ctaBg: '#FBC02D',
        countdownInherited: '#8131C1',
        countdownColor: '#fff',
        countdownBg: '#6A27A0',
      };
  }
};
