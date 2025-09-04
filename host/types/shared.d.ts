declare module "shared/Button" {
  const Button: React.ComponentType;
  export default Button;
}

declare module "shared/components" {
  const components: any;
  export default components;
}

declare module "shared/shared" {
  const Shared: React.ComponentType;
  export default Shared;
}

declare module 'shared/Icon' {
  import { ComponentType } from 'react'
  import { IconBaseProps } from 'react-icons'

  interface IconProps extends IconBaseProps {
    name: string
  }

  const Icon: ComponentType<IconProps>
  export default Icon
}

declare module "shared/Footer" {
  const Footer: React.ComponentType;
  export default Footer;
}
