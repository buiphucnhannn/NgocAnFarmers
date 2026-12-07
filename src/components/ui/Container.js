import { cn } from "@/lib/utils";

/** Khung nội dung giới hạn chiều rộng (max-w-frame), căn giữa. */
export default function Container({ as: Tag = "div", className, children, ...props }) {
  return (
    <Tag className={cn("container-frame", className)} {...props}>
      {children}
    </Tag>
  );
}
