declare module '*.svg' {
  import React = require('react');
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  const src: string;
  export default src;
}

declare module '*.jpg' {
  const content: string;
  export default content;
}

declare module '*.png' {
  const content: string;
  export default content;
}

declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

// For react-tsparticles
declare module 'tsparticles';
declare module 'react-tsparticles';

// For react-intersection-observer
declare module 'react-intersection-observer' {
  export interface IntersectionOptions extends IntersectionObserverInit {
    triggerOnce?: boolean;
    skip?: boolean;
    rootMargin?: string;
    threshold?: number | number[];
  }

  export interface IntersectionObserverProps extends IntersectionOptions {
    children: (args: {
      ref: (node?: Element | null) => void;
      inView: boolean;
      entry: IntersectionObserverEntry | undefined;
    }) => React.ReactNode;
    onChange?: (inView: boolean, entry: IntersectionObserverEntry) => void;
  }

  const InView: React.FC<IntersectionObserverProps>;
  export default InView;
}
