import "lucide-react-native";

declare module "lucide-react-native" {
  import { ForwardRefExoticComponent } from "react";
  import { SvgProps } from "react-native-svg";

  export interface LucideProps extends SvgProps {
    size?: string | number;
    color?: string;
    fill?: string;
    strokeWidth?: string | number;
    absoluteStrokeWidth?: boolean;
    "data-testid"?: string;
  }

  export type LucideIcon = ForwardRefExoticComponent<LucideProps>;
}
