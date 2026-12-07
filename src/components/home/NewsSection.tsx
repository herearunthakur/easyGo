import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { newsItems as fallbackNews, type NewsItem } from "@/data/news";
import { fetchNewsItems } from "@/lib/api/services";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function NewsSection() {
  const [items, setItems] = useState<NewsItem[]>(fallbackNews);

  useEffect(() => {
    fetchNewsItems().then(setItems);
  }, []);

  const preview = items.slice(0, 3);

  return (
    <section className="bg-muted/50 py-16 md:py-24">
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-heading text-3xl font-bold md:text-4xl">News & Events</h2>
            <p className="mt-2 text-muted-foreground">Latest updates from EasyGo Technologies.</p>
          </div>
          <Link to="/events" className="text-primary font-medium hover:underline">
            See all news
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {preview.map((item) => (
            <Card key={item.id} className="hover:shadow-card transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary">{item.category}</Badge>
                  <time className="text-xs text-muted-foreground">{formatDate(item.date)}</time>
                </div>
                <CardTitle className="text-lg">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-3">{item.excerpt}</p>
                <Link
                  to="/events"
                  className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
                >
                  Read more
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}