import type { ElementType, ReactNode } from "react";

type SharedContainerProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
};

export default function SharedContainer({
  as: Tag = "section",
  className = "",
  children,
  id,
}: SharedContainerProps) {
  return (
    <Tag className={`mx-auto w-full max-w-[1600px] px-6 md:px-12 ${className}`} id={id}>
      {children}
    </Tag>
  );
}
