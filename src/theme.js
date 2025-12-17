import {
  Accordion,
  ActionIcon,
  Autocomplete,
  Badge,
  Button,
  createTheme,
  Drawer,
  FileInput,
  Input,
  InputLabel,
  Menu,
  Modal,
  MultiSelect,
  NumberInput,
  Paper,
  Radio,
  rem,
  Select,
  Tabs,
  Textarea,
  TextInput,
  virtualColor,
  Notification,
  Text,
  Title,
  Checkbox,
  Pagination,
  LoadingOverlay,
} from "@mantine/core";
import styles from "./style.module.css";
import { RichTextEditor } from "@mantine/tiptap";

export const theme = createTheme({
  cursorType: "pointer",
  breakpoints: {
    xs: "500px",
    sm: "768px",
    md: "992px",
    lg: "1200px",
    xl: "1440px",
    xxl: "1920px",
  },
  colors: {
    pantone: [
      "#427A8A",
      "#0047bb",
      "#101820",
      "#427A8A",
      "#427A8A",
      "#427A8A",
      "#427A8A",
      "#427A8A",
      "#427A8A",
      "#427A8A",
    ],
     blue: [
      "#adb8fa",
      "#a6cbfa",
      "#1d4c78",
      "#dde9f8",
      "#dde9f8",
      "#dde9f8",
      "#dde9f8",
      "#dde9f8",
      "#dde9f8",
      "#dde9f8",
    ],
    error: [
      "#9A2200",
      "#9A2200",
      "#9A2200",
      "#9A2200",
      "#9A2200",
      "#9A2200",
      "#9A2200",
      "#9A2200",
      "#9A2200",
      "#9A2200",
    ],
    warning: [
      "#f79400",
      "#f79400",
      "#f79400",
      "#f79400",
      "#f79400",
      "#f79400",
      "#f79400",
      "#f79400",
      "#f79400",
      "#f79400",
    ],
    popYellow: [
      "#ffdf70",
      "#ffdf70",
      "#ffdf70",
      "#ffdf70",
      "#ffdf70",
      "#ffdf70",
      "#ffdf70",
      "#ffdf70",
      "#ffdf70",
      "#ffdf70",
    ],
    primary: virtualColor({
      name: "primary",
      dark: "pantone",
      light: "pantone",
    }),
  },
  fontSizes: {
    lg: "18px",
    md: "16px",
    sm: "12px",
    xl: "24px",
    xs: "10px",
  },
  shadows: {
    md: "1px 1px 3px rgba(0, 0, 0, .25)",
    xl: "5px 5px 3px rgba(0, 0, 0, .25)",
  },
  headings: {
    fontFamily: "Inter, sans-serif",
    sizes: {
      h1: { fontSize: rem(36) },
    },
  },
  fontFamily: "Inter, sans-serif",
  primaryColor: "primary",

  components: {
    Input: Input.extend({
      styles: {
        input: {
          backgroundColor: "light-dark(var(--bgWhite), var(--bgWhite))",
          border: "none",
          borderRadius: 15,
        },
      },
    }),
    TextInput: TextInput.extend({
      styles: {
        input: {
          backgroundColor: "#121416",
          border: "1.151px solid #7E7E86",
          borderRadius: 15,
          color: "white",
          height: "100%",
        },
        wrapper: {
          height: "100%",
        },
        label: {
          color: "white",
        },
      },
    }),
    Input: Input.extend({
  styles: {
    input: {
      backgroundColor: "#121416",
      border: "1.151px solid #7E7E86",
      borderRadius: 15,
      color: "white",
      height: "100%",
      transition: "border-color 0.2s ease, box-shadow 0.2s ease",

      "&::placeholder": {
        color: "#9ca3af",
      },

      "&:hover": {
        borderColor: "#9EA0A6",
      },

      "&:focus": {
        borderColor: "#a78bfa",
        boxShadow: "0 0 0 2px rgba(167,139,250,0.25)",
      },
    },
    wrapper: {
      height: "100%",
    },
    label: {
      color: "white",
    },
  },
}),

    FileInput: FileInput.extend({
      styles: {
        input: {
          backgroundColor: "light-dark(var(--bgWhite), var(--bgWhite))",
          border: "none",
          borderRadius: 15,
          color: "var(--textBlack)",
          height: "100%",
        },
        wrapper: {
          height: "100%",
        },
        label: {
          color: "var(--textBlack)",
        },
      },
    }),
    MultiSelect: MultiSelect.extend({
      styles: {
        input: {
          backgroundColor: "light-dark(var(--bgWhite), var(--bgWhite))",
          border: "none",
          borderRadius: 15,
          color: "var(--textBlack)",
          height: "100%",
        },
        wrapper: {
          height: "100%",
        },
        inputField: {
          backgroundColor: "transparent",
        },
        dropdown: {
          backgroundColor: "light-dark(var(--bgWhite), var(--bgWhite))",
        },
        label: {
          color: "var(--textBlack)",
        },
      },
    }),
    Select: Select.extend({
      styles: {
        input: {
          backgroundColor: "#121416",
          border: "1.151px solid #7E7E86",
          borderRadius: 15,
          color: "white",
          height: "100%",
        },
        wrapper: {
          height: "100%",
        },
        dropdown: {
          backgroundColor: "#121416",
          padding: "15px",
          borderRadius: 20,
          minWidth: "250px",
          border:"1px solid #7E7E86"
        },
        label: {
          color: "white",
        },
        option: {
          color: "white",
          fontSize: 16,
          padding: 10,
          margin: "10px 0px",
        },
      },
      classNames: {
        option: styles.selectOptionHover,
      },
    }),
    LoadingOverlay: LoadingOverlay.extend({
      styles: {
        overlay: {
          backgroundColor: "#101012",
        },
      }
    }),
    Autocomplete: Autocomplete.extend({
      styles: {
        input: {
          backgroundColor: "light-dark(var(--bgWhite), var(--bgWhite))",
          border: "none",
          borderRadius: 15,
          color: "var(--textBlack)",
          height: "100%",
        },
        wrapper: {
          height: "100%",
        },
        dropdown: {
          backgroundColor: "light-dark(var(--bgWhite), var(--bgWhite))",
        },
        label: {
          color: "var(--textBlack)",
        },
      },
    }),
    NumberInput: NumberInput.extend({
      styles: {
        input: {
          backgroundColor: "light-dark(var(--bgWhite), var(--bgWhite))",
          border: "none",
          borderRadius: 15,
          color: "var(--textBlack)",
          height: "100%",
        },
        wrapper: {
          height: "100%",
        },
        label: {
          color: "var(--textBlack)",
        },
      },
    }),
    Textarea: Textarea.extend({
      styles: {
        input: {
          backgroundColor: "light-dark(var(--bgWhite), var(--bgWhite))",
          border: "none",
          borderRadius: 15,
          color: "var(--textBlack)",
          height: "100%",
        },
        wrapper: {
          height: "100%",
        },
        label: {
          color: "var(--textBlack)",
        },
      },
    }),
    Pagination: Pagination.extend({
      styles: {
        control: {
          background: "#2d2d2d",
          color: "#ffffff",
          border: "1px solid #4b4b4b",
          borderRadius: "8px",
          transition: "all 0.2s ease",

          "&:hover": {
            background: "#333333",
            color: "#ffffff",
          },

          "&[data-active]": {
            background: "#427A8A",
            color: "#ffffff",
            borderColor: "#427A8A",
          },

          "&[data-disabled]": {
            opacity: 0.4,
            cursor: "not-allowed",
          },
        },
      },
}),

    Radio: Radio.extend({
      // styles: {
      //   icon: {
      //     color: 'var(--tropical)',
      //   },
      // },
    }),
    Checkbox: Checkbox.extend({
      styles: {
        label: {
          fontSize: 16,
          color: "var(--textBlack)",
        },
      },
    }),
    Button: Button.extend({
      // defaultProps: {
      //   ff: 'Roboto Mono, Roboto, sans-serif',
      // },
      classNames: {
        root: styles.button,
      },
    }),
    ActionIcon: ActionIcon.extend({
      // defaultProps: {
      //   ff: 'Roboto Mono, Roboto, sans-serif',
      // },
      classNames: {
        root: styles.button,
      },
    }),
    Text: Text.extend({
      // styles: {
      //   root: {
      //     color: 'light-dark(#202020, #EDFFF6)',
      //   },
      // },
    }),
    Title: Title.extend({
      // styles: {
      //   root: {
      //     color: 'light-dark(#202020, #EDFFF6)',
      //   },
      // },
    }),
    InputLabel: InputLabel.extend({
      // styles: {
      //   label: {
      //     width: '100%',
      //   },
      // },
    }),
    Modal: Modal.extend({
  styles: {
    header: {
      backgroundColor: "#2d2d2d",
      borderBottom: "1px solid #3a3a3a",
      color: "#ffffff",
      padding: "16px 20px",
    },

    content: {
      borderRadius: "20px",
      backgroundColor: "#2d2d2d",
      color: "#ffffff",
      boxShadow: "0 4px 16px rgba(0, 0, 0, 0.5)",
      border: "1px solid #3a3a3a",
      padding: "0",
    },

    title: {
      color: "#ffffff",
      fontWeight: 600,
      fontSize: "20px",
    },

    body: {
      backgroundColor: "transparent",
      color: "#e0e0e0",
      padding: "20px",
    },

    close: {
      color: "#aaa",
      "&:hover": {
        color: "#fff",
        backgroundColor: "#3a3a3a",
      },
    },
  },
}),

RichTextEditor: RichTextEditor.extend({
  styles: {
    root: {
      backgroundColor: "transparent",
    },
    content: {
      backgroundColor: "#2d2d2d",
      color: "#ffffff",
      borderRadius: "8px",
    },
    toolbar: {
      backgroundColor: "#2d2d2d",
      border: "1px solid #3a3a3a",
      borderRadius: "8px 8px 0 0",
    },
    controlsGroup: {
      backgroundColor: "transparent",
    },
    control: {
      backgroundColor: "transparent",
      color: "#ffffff",
      border: "none",
      borderRadius: "6px",
      transition: "background-color 0.2s ease, color 0.2s ease",

      "&:hover": {
        backgroundColor: "red !important",
      },

      "&[data-active='true']": {
        backgroundColor: "#427A8A !important", // override mantine-primary-color-light
        color: "red !important",
        boxShadow: "0 0 6px rgba(82, 49, 120, 0.6)",
      },
    },
  },
}),



    Paper: Paper.extend({
      styles: {
        root: {
          borderRadius: 22,
          padding: 20,
        },
      },
    }),
    Drawer: Drawer.extend({
      // styles: {
      //   content: {
      //     backgroundColor: 'light-dark(var(--mantine-color-gray-0), var(--deep-tropical))',
      //   },
      //   header: {
      //     backgroundColor: 'light-dark(var(--mantine-color-gray-0), var(--deep-tropical))',
      //   },
      //   body: {
      //     backgroundColor: 'light-dark(var(--mantine-color-gray-0), var(--deep-tropical))',
      //   },
      // },
    }),
    Badge: Badge.extend({
      // classNames: {
      //   root: styles.badgeRoot,
      // },
    }),
    Accordion: Accordion.extend({
      classNames: {
        root: styles.accordionRoot,
        item: styles.accordionItem,
        control: styles.accordionControl,
        label: styles.accordionLabel,
        panel: styles.accordionPanel,
        content: styles.accordionContent,
      },
    }),
    Menu: Menu.extend({
  styles: {
    dropdown: {
      backgroundColor: "#2d2d2d",
      border: "1px solid #3a3a3a",
      borderRadius: "12px",
      padding: "10px",
      color: "#ffffff",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
      maxWidth: 220,
    },
    item: {
      backgroundColor: "transparent",
      color: "#ffffff",
      fontSize: "14px",
      fontWeight: 500,
      borderRadius: "8px",
      padding: "8px 12px",
      transition: "all 0.2s ease",

      "&:hover": {
        backgroundColor: "#3a3a3a",
      },

      "&[data-hovered='true']": {
        backgroundColor: "#3a3a3a",
      },

      "&[data-active='true']": {
        backgroundColor: "#427A8A",
        color: "#ffffff",
      },
    },
  },
}),

    Tabs: Tabs.extend({
      classNames: {
        tab: styles.tabsTab,
        list: styles.tabsList,
        panel: styles.tabPanel,
      },
    }),
    Notification: Notification.extend({
      styles: {
        root: {
          backgroundColor: "#1A1A1B", // dark background
          color: "#ffffff", // white text
          border: "1px solid #3a3a3a",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.4)",
        },
        title: {
          color: "#ffffff",
          fontWeight: 600,
        },
        description: {
          color: "#cccccc",
        },
        closeButton: {
          color: "#aaa",
          "&:hover": {
            backgroundColor: "#3a3a3a",
            color: "#fff",
          },
        },
        icon: {
          color: "#427A8A", // purple accent color
        },
      },
    }),
  },
  other: {
    // primaryBlue: "#437ABA",
    primaryBlue: "#427A8A",
    primaryDarkBlue: "#427ABA",
    pantoneBlue: "#0047bb",
    pantoneBlack: "#101820",
    pantoneDarkPurple: "#3f2a56",
    lightPurple: "#adb8fa",
    skyBlue: "#a6cbfa",
    darkBlue: "#1d4c78",
    grey: "#dde9f8",
    bgDarkGrey: "#121416",
    bgGrey: "#1A1A1B",
    borderGray:"#3a3a3a",
    bgWhite: "#f6f4f7",
    textBlack: "#383838",
  },
});

export const resolver = (t) => ({
  variables: {
    "--primaryBlue": t.other.primaryBlue,
    "--pantoneBlue": t.other.pantoneBlue,
    "--pantoneBlack": t.other.pantoneBlack,
    "--pantoneDarkPurple": t.other.pantoneDarkPurple,
    "--lightPurple": t.other.lightPurple,
    "--skyBlue": t.other.skyBlue,
    "--darkBlue": t.other.darkBlue,
    "--bgGrey": t.other.bgGrey,
    "--bgWhite": t.other.bgWhite,
    "--grey": t.other.grey,
    "--error": t.colors.error[0],
    "--warning": t.colors.warning[0],
    "--textBlack": t.other.textBlack,
  },
  light: {},
  dark: {},
});
