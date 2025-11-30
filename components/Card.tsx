import * as React from "react";

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={`
        bg-white text-black flex flex-col gap-6 rounded-xl border border-black/20 py-6 shadow-sm dark:bg-components-dark dark:text-white
        ${className}`}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={`
        grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 ${className}
      `}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={`leading-none font-semibold ${className}`} {...props} />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={`text-black/70 dark:text-white text-sm ${className}`}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={`px-6 ${className}`} {...props} />;
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={`flex items-center px-6 ${className}`} {...props} />;
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
};
