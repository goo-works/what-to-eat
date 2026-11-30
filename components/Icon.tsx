export type IconText =
  | "search"
  | "result"  
  | "history"
  | "pin"
  | "mail"
  | "clock"
  | "star"
  | "money"
  | "cutlery"
  | "walking"
  | "heart"   
  | "settings"
  | "terms"
  | "privacy"
  | "logout"
  | "person"
  | "none"
  | "trash"
  ;

// カラーマップの定義
const ColorMap = {
  orange: "var(--color-primary)",
  gray: "var(--color-text-gray)",
  white: "var(--color-white)"
} as const;

type ColorType = keyof typeof ColorMap;

type IconProps = {
  type: IconText;
  className?: string;
  color?: ColorType;
};

export function Icon({ type, className, color = "orange" }: IconProps) {
  const actualColor = ColorMap[color];

  switch (type) {
    // =========================
    // Search (さがす)
    // =========================
    case "search":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <circle
            cx="11"
            cy="11"
            r="7"
            stroke={actualColor}
            strokeWidth="2"
          />
          <line
            x1="21"
            y1="21"
            x2="16.65"
            y2="16.65"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // =========================
    // Result (マッチ) 🌟独立（線だけのハート）
    // =========================
    case "result":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <path
            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // =========================
    // History (履歴)
    // =========================
    case "history":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <path
            d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="3 3 3 8 8 8"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="12"
            y1="7"
            x2="12"
            y2="12"
            stroke={actualColor}
            strokeWidth="2"
          />
          <line
            x1="12"
            y1="12"
            x2="14.5"
            y2="14.5"
            stroke={actualColor}
            strokeWidth="2"
          />
        </svg>
      );

    // =========================
    // Pin
    // =========================
    case "pin":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <path
            d="M20 10C20 15.5 12 22 12 22C12 22 4 15.5 4 10C4 5.58 7.58 2 12 2C16.42 2 20 5.58 20 10Z"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="10"
            r="3"
            stroke={actualColor}
            strokeWidth="2"
          />
        </svg>
      );

    // =========================
    // Mail
    // =========================
    case "mail":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <g>
            <path
              d="M510.746 110.361c-2.128-10.754-6.926-20.918-13.926-29.463c-1.422-1.794-2.909-3.39-4.535-5.009
              c-12.454-12.52-29.778-19.701-47.531-19.701H67.244c-17.951 0-34.834 7-47.539 19.708c-1.608 1.604-3.099 3.216-4.575 5.067
              c-6.97 8.509-11.747 18.659-13.824 29.428C0.438 114.62 0 119.002 0 123.435v265.137c0 9.224 1.874 18.206 5.589 26.745
              c3.215 7.583 8.093 14.772 14.112 20.788c1.516 1.509 3.022 2.901 4.63 4.258c12.034 9.966 27.272 15.45 42.913 15.45h377.51
              c15.742 0 30.965-5.505 42.967-15.56c1.604-1.298 3.091-2.661 4.578-4.148c5.818-5.812 10.442-12.49 13.766-19.854l0.438-1.05
              c3.646-8.377 5.497-17.33 5.497-26.628V123.435C512 119.06 511.578 114.649 510.746 110.361z M34.823 99.104
              c0.951-1.392,2.165-2.821 3.714-4.382c7.689-7.685 17.886-11.914 28.706-11.914h377.51c10.915 0 21.115 4.236 28.719 11.929
              c1.313 1.327 2.567 2.8 3.661 4.272l2.887 3.88l-201.5 175.616c-6.212 5.446-14.21 8.443-22.523 8.443
              c-8.231 0-16.222-2.99-22.508-8.436L32.19 102.939L34.823 99.104z M26.755 390.913c-0.109-0.722-0.134-1.524-0.134-2.341V128.925
              l156.37 136.411L28.199 400.297L26.755 390.913z M464.899 423.84c-6.052 3.492-13.022 5.344-20.145 5.344H67.244
              c-7.127 0-14.094-1.852-20.142-5.344l-6.328-3.668l159.936-139.379l17.528 15.246c10.514 9.128 23.922 14.16 37.761 14.16
              c13.89 0 27.32-5.032 37.827-14.16l17.521-15.253L471.228 420.18L464.899 423.84z M485.372 388.572
              c0 0.803-0.015 1.597-0.116 2.304l-1.386 9.472L329.012 265.409l156.36-136.418V388.572z"
              fill={actualColor}
              stroke={actualColor}
              strokeWidth="16"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    // =========================
    // Clock
    // =========================
    case "clock":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke={actualColor}
            strokeWidth="2"
          />
          <path
            d="M12 7V12L15.5 14"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // =========================
    // Star
    // =========================
    case "star":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <path
            d="M12 3L14.78 8.63L21 9.54L16.5 13.93L17.56 20.13L12 17.2L6.44 20.13L7.5 13.93L3 9.54L9.22 8.63L12 3Z"
            fill={actualColor}
          />
        </svg>
      );

    // =========================
    // Money
    // =========================
    case "money":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke={actualColor}
            strokeWidth="2"
          />
          <path
            d="M8.5 6.5L12 12L15.5 6.5"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 12V18"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M9 14H15"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M9 17H15"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    // =========================
    // Cutlery
    // =========================
    case "cutlery":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <path
            d="M7 3V9"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M5 3V9C5 10.1 5.9 11 7 11C8.1 11 9 10.1 9 9V3"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 11V21"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M16 3V21"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M16 3C19 4.5 19 8 16 10"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    // =========================
    // Walking
    // =========================
    case "walking":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <circle
            cx="14"
            cy="4"
            r="2"
            stroke={actualColor}
            strokeWidth="2"
          />
          <path
            d="M13 7L11 12L15 15"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 9L16 11"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M11 12L8 18L5 20"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 15L18 19L20 19"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // =========================
    // Heart (ハート) 🌟独立（全て塗りつぶしのハート）
    // =========================
    case "heart":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <path
            d="M20.84 4.61C19.77 3.54 18.35 3 16.93 3C15.51 3 14.09 3.54 13.02 4.61L12 5.63L10.98 4.61C8.74 2.37 5.1 2.37 2.86 4.61C0.62 6.85 0.62 10.49 2.86 12.73L12 21.87L21.14 12.73C23.38 10.49 23.38 6.85 21.14 4.61H20.84Z"
            fill={actualColor}
          />
        </svg>
      );

    // =========================
    // Settings
    // =========================
    case "settings":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <path
            d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.15a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="12"
            r="3"
            stroke={actualColor}
            strokeWidth="2"
          />
        </svg>
      );

    // =========================
    // Terms
    // =========================
    case "terms":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <path
            d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="14 2 14 8 20 8"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="16"
            y1="13"
            x2="8"
            y2="13"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="16"
            y1="17"
            x2="8"
            y2="17"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <polyline
            points="10 9 9 9 8 9"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    // =========================
    // Privacy
    // =========================
    case "privacy":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <path
            d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // =========================
    // Logout
    // =========================
    case "logout":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <path
            d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="16 17 21 12 16 7"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="21"
            y1="12"
            x2="9"
            y2="12"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    // =========================
    // Person
    // =========================
    case "person":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <path
            d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="7"
            r="4"
            stroke={actualColor}
            strokeWidth="2"
          />
        </svg>
      );
      case "trash":
      return (
        <svg
          className={className}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://w3.org"
          aria-hidden="true"
        >
          <path
            d="M3 6H21"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 6V4A2 2 0 0 1 10 2H14A2 2 0 0 1 16 4V6"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          <path
            d="M19 6L18 20A2 2 0 0 1 16 22H8A2 2 0 0 1 6 20L5 6"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <line
            x1="10"
            y1="11"
            x2="10"
            y2="17"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="14"
            y1="11"
            x2="14"
            y2="17"
            stroke={actualColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

      case "none": 
      return 

    default:
      return null;
  }
}
