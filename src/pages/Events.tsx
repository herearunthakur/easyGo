import { useEffect, useState } from "react";
import { PageMeta } from "@/components/PageMeta";
import { fetchEvents } from "@/lib/api/services";
import type { EventItem } from "@/lib/api/transform";
import { newsItems } from "@/data/news";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const initial: EventItem[] = newsItems.map((n) => ({
  ...n,
  body: n.excerpt,
  image: "",
}));

export default function Events() {
  const [items, setItems] = useState<EventItem[]>(initial);

  useEffect(() => {
    fetchEvents().then(setItems);
  }, []);

  return (
    <>
      <PageMeta title="News & Events" description="Latest news and events from EasyGo Technologies." />

      <section className="bg-muted/30 py-12 md:py-16 border-b">
        <div className="container">
          <h1 className="font-heading text-3xl md:text-4xl font-bold">News & Events</h1>
          <p className="mt-2 text-muted-foreground">Company updates and announcements.</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container space-y-6 max-w-3xl">
          {items.map((item) => (
            <Card key={item.id}>
              {item.image ? (
                <img
                  src={item.image}
                  alt=""
                  className="w-full max-h-64 object-cover rounded-t-lg"
                  loading="lazy"
                />
              ) : null}
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Badge variant="secondary">{item.category}</Badge>
                  <time className="text-sm text-muted-foreground">{formatDate(item.date)}</time>
                </div>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{item.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}