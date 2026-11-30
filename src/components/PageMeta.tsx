import { useEffect } from "react";

type PageMetaProps = {
  title: string;
  description?: string;
};

export function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    document.title = `${title} | EasyGo Technologies`;
    const meta = document.querySelector('meta[name="description"]');
    if (description) {
      if (meta) {
        meta.setAttribute("content", description);
      } else {
        const el = document.createElement("meta");
        el.name = "description";
        el.content = description;
        document.head.appendChild(el);
      }
    }
  }, [title, description]);

  return null;
}