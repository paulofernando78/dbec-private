import {
  Children,
  Fragment,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactNode,
} from "react";

type SurfaceElement = "div" | "section" | "article" | "details" | "nav";

type SurfaceProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children" | "className" | "id" | "title"
> & {
  as?: SurfaceElement;
  id?: string;
  title?: ReactNode;
  titleAs?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  titleClassName?: string;
  maxContent?: boolean;
  inset?: boolean;
};

const getLastChild = (children: ReactNode): ReactNode => {
  const lastChild = Children.toArray(children).at(-1);

  if (
    isValidElement<{ children?: ReactNode }>(lastChild) &&
    lastChild.type === Fragment
  ) {
    return getLastChild(lastChild.props.children);
  }

  return lastChild;
};

export const Surface = ({
  as = "div",
  id,
  title,
  titleAs: Title = "h2",
  children,
  maxContent = false,
  inset = false,
  className = "",
  contentClassName = "",
  titleClassName = "",
  ...rest
}: SurfaceProps) => {
  const Component = as as ElementType;
  const hasCustomBackground = /(?:^|\s)bg-/.test(className ?? "");
  const lastChild = getLastChild(children);
  const lastChildType = isValidElement(lastChild) ? lastChild.type : undefined;
  const hasTrailingRadio =
    (typeof lastChildType === "function" ||
      (typeof lastChildType === "object" && lastChildType !== null)) &&
    "compactCardBottom" in lastChildType &&
    lastChildType.compactCardBottom === true;

  return (
    <Component
      id={id}
      className={`
      w-full
      min-w-0
      max-w-full
      text-(--text-color)
      rounded-xl
      ${hasCustomBackground ? "" : "bg-(--surface)"}
      ${maxContent ? "w-fit max-w-full" : ""} ${className}`}
      {...rest}
    >
      {title && <Title className={`text-lg font-bold mb-4 p-4 pb-3 border-b-4 border-white ${titleClassName}`}>{title}</Title>}
      {inset ? (
        <div
          className={`rounded-xl bg-(--white) p-4 ${contentClassName}`}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </Component>
  );
};
