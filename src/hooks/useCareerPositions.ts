import { useEffect, useState } from "react";
import type { CareerPosition } from "@/data/careers";
import { careerPositions as fallback } from "@/data/careers";
import { fetchVacancies } from "@/lib/api/services";

export function useCareerPositions() {
  const [positions, setPositions] = useState<CareerPosition[]>(fallback);
  const [loading, setLoading] = useState(true);
  const [fromApi, setFromApi] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { positions: list, fromApi: api } = await fetchVacancies();
      if (cancelled) return;
      setPositions(list);
      setFromApi(api);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const getById = (id: string) => positions.find((p) => p.id === id);

  return { positions, loading, fromApi, getById };
}