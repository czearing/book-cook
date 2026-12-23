import type { ReactElement } from "react";
import Image from "next/image";

/** Decorative mark for use beside the app name or inside a labeled control. */
export const BookCookIcon = ({ size }: { size: number }): ReactElement => (
  <Image
    src="/image/Book-Cook-Logo.svg"
    alt=""
    width={size}
    height={size}
    priority
  />
);
