// CSS module type declarations for TypeScript
declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

// Side-effect CSS imports (globals.css)
declare module '*.css';
