"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in milliseconds before the element animates in. */
  delay?: number;
  /** Direction the element travels from. */
  direction?: "up" | "down" | "left" | "right" | "none";
  /** Render as a block element instead of inline. */
  as?: "div" | "section" | "li" | "article" | "span";
  /** Optional id, used for in-page anchors. */
  id?: string;
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  as: Tag = "div",
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      // @ts-expect-error -- polymorphic ref across element types
      ref={ref}
      id={id}
      className={cn("reveal", `reveal-${direction}`, visible && "is-visible", className)}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}

export function Stagger({
  children,
  className,
  step = 80,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  step?: number;
  direction?: RevealProps["direction"];
}) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <div className={className}>
      {items.map((child, index) => (
        <Reveal key={index} delay={index * step} direction={direction}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}
