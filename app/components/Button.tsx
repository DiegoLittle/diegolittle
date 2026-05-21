"use client";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode };

export default function Button({ children, ...rest }: Props) {
  return (
    <button className="btn btn-primary" {...rest}>
      {children}
    </button>
  );
}
