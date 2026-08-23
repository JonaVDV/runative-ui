import type { Attachment } from "svelte/attachments";

interface InterestOptions {
  onInterest?: () => void;
  onLoseInterest?: () => void;
  interestDelayStart?: number;
  interestDelayEnd?: number;
}

export function interest<const T extends InterestOptions>(options: T): Attachment<HTMLElement> {
  const { interestDelayStart = 500, interestDelayEnd = 500 } = options;

  let interestStartTimeout: ReturnType<typeof setTimeout>;

  let interestEndTimeout: ReturnType<typeof setTimeout>;

  return (node: HTMLElement) => {
    node.addEventListener("mouseenter", () => {
      interestStartTimeout = setTimeout(() => {
        node.dispatchEvent(new CustomEvent("interest"));
        options.onInterest?.();
      }, interestDelayStart);
    });

    node.addEventListener("mouseleave", () => {
      clearTimeout(interestStartTimeout);
      interestEndTimeout = setTimeout(() => {
        node.dispatchEvent(new CustomEvent("loseinterest"));
        options.onLoseInterest?.();
      }, interestDelayEnd);
    });

    return () => {
      node.removeEventListener("mouseenter", () => {
        clearTimeout(interestStartTimeout);
      });
      node.removeEventListener("mouseleave", () => {
        clearTimeout(interestEndTimeout);
      });
    };
  };
}
