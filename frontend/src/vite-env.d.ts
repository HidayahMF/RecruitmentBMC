/// <reference types="vite/client" />

declare module "*.png" {
  const source: string;
  export default source;
}

interface Window {
  google?: {
    accounts: {
      id: {
        initialize: (options: { client_id: string; callback: (response: { credential: string }) => void }) => void;
        renderButton: (parent: HTMLElement, options: { type: "standard"; theme: "outline" | "filled_blue"; size: "large"; text: "continue_with"; shape: "rectangular"; width: number }) => void;
        cancel: () => void;
      };
    };
  };
}
