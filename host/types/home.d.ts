// declare module "home/home" {
//   const HomePage: React.ComponentType;
//   export default HomePage;
// }


declare module "home/home" {
  import { ComponentType } from 'react';

  interface HomePageProps {
    title?: string;
    [key: string]: any; // پذیرش هر prop دیگری
  }

  const HomePage: ComponentType<HomePageProps>;
  export default HomePage;
}

declare module "home/" {
  const HomePage: React.ComponentType;
  export default HomePage;
}

