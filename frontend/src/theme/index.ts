import { createTheme, MantineTheme } from '@mantine/core';


export const theme = createTheme({
  primaryColor: 'brand',

  colors: {
    brand: ['#e6f4f6', '#cce9ec', '#99d3d9', '#66bdc6', '#33a7b3', '#1a7f86', '#0f5f65', '#0b4d53', '#073d44', '#052b30'],
    dark: ['#C1C2C5', '#A6A7AB', '#909296', '#5C5F66', '#373A40', '#2C2E33', '#25262B', '#1A1B1E', '#141517', '#101113'],
  },

  components: {
    Notification: {
      styles: (theme: MantineTheme) => ({
        root: { borderRadius: theme.radius.sm },
        title: { fontWeight: 600 },
        description: { fontSize: theme.fontSizes.sm },
        icon: { marginRight: theme.spacing.sm },
      }),
    },

    Card: {
      styles: (theme: MantineTheme) => ({
        root: { borderRadius: theme.radius.md, padding: theme.spacing.md },
      }),
    },
  },
});
