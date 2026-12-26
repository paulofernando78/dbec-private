import {
  Children,
  Fragment,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactNode,
} from "react";

type SurfaceElement = "div" | "section" | "article" | "details" | "nav";

type WhiteProps = Omit<ComponentPropsWithoutRef<"div">, "className"> & {
  className?: string;
  children: ReactNode;
};

/** Bloco branco simples: sempre `rounded-xl bg-(--white) p-4`. */
export const White = ({ className = "", children, ...rest }: WhiteProps) => (
  <div
    className={`min-w-0 max-w-full rounded-xl bg-(--white) p-4 text-(--text-color) ${className}`}
    {...rest}
  >
    {children}
  </div>
);

export type SurfaceProps = Omit<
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

const SurfaceCard = ({
  baseClassName,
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
}: SurfaceProps & { baseClassName: string }) => {
  const Component = as as ElementType;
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
      min-w-0
      max-w-full
      text-(--text-color)
      rounded-xl
      ${baseClassName}
      ${maxContent ? "w-fit" : "w-full"} ${className}`}
      {...rest}
    >
      {title && <Title className={`text-lg font-black mb-4 uppercase ${titleClassName}`}>{title}</Title>}
      {inset ? (
        <White className={contentClassName}>{children}</White>
      ) : (
        children
      )}
    </Component>
  );
};

export const Surface = (props: SurfaceProps) => (
  <SurfaceCard {...props} baseClassName="bg-(--surface) p-4" />
);
