"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  CITY_AREAS,
  CUISINES,
  RESTAURANTS,
  SETTINGS,
  type CityArea,
  type Cuisine,
  type Setting,
} from "@/lib/domain/restaurants";

const CUISINE_LABEL = new Map(CUISINES.map((c) => [c.value, c.label]));
const SETTING_LABEL = new Map(SETTINGS.map((s) => [s.value, s.label]));

type Price = 3 | 4;

/** Filterable list of $$$ and $$$$ Manhattan restaurants by cuisine, setting, area and price. */
export function RestaurantGuide() {
  const [cuisine, setCuisine] = useState<Cuisine | null>(null);
  const [setting, setSetting] = useState<Setting | null>(null);
  const [area, setArea] = useState<CityArea | null>(null);
  const [price, setPrice] = useState<Price | null>(null);

  // Only offer cuisines that have at least one restaurant.
  const cuisines = useMemo(() => CUISINES.filter((c) => RESTAURANTS.some((r) => r.cuisine === c.value)), []);

  const results = RESTAURANTS.filter(
    (r) =>
      (!cuisine || r.cuisine === cuisine) &&
      (!setting || r.setting === setting) &&
      (!area || r.area === area) &&
      (!price || r.price === price),
  ).sort((a, b) => a.name.localeCompare(b.name));

  const filtered = cuisine || setting || area || price;

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-border py-6">
        <FilterRow label="Setting">
          {SETTINGS.map((s) => (
            <Chip key={s.value} filter="setting" value={s.value} active={setting === s.value} onClick={() => setSetting(setting === s.value ? null : s.value)} title={s.description}>
              {s.label}
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label="Cuisine">
          {cuisines.map((c) => (
            <Chip key={c.value} filter="cuisine" value={c.value} active={cuisine === c.value} onClick={() => setCuisine(cuisine === c.value ? null : c.value)}>
              {c.label}
            </Chip>
          ))}
        </FilterRow>
        <div className="flex flex-col gap-5 md:flex-row md:gap-12">
          <FilterRow label="Area">
            {CITY_AREAS.map((a) => (
              <Chip key={a.value} filter="area" value={a.value} active={area === a.value} onClick={() => setArea(area === a.value ? null : a.value)}>
                {a.label}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow label="Price">
            {([3, 4] as const).map((p) => (
              <Chip key={p} filter="price" value={String(p)} active={price === p} onClick={() => setPrice(price === p ? null : p)}>
                {"$".repeat(p)}
              </Chip>
            ))}
          </FilterRow>
        </div>
      </div>

      <div className="mt-6 flex items-baseline justify-between gap-4">
        <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-stone" aria-live="polite" data-restaurant-count>
          {results.length} {results.length === 1 ? "restaurant" : "restaurants"}
        </p>
        {filtered ? (
          <button
            type="button"
            onClick={() => {
              setCuisine(null);
              setSetting(null);
              setArea(null);
              setPrice(null);
            }}
            className="text-xs uppercase tracking-[0.16em] text-ink underline-offset-4 hover:underline"
          >
            Clear filters
          </button>
        ) : null}
      </div>

      {results.length === 0 ? (
        <p className="mt-6 border border-border bg-paper p-8 text-muted-foreground">No restaurants match all of those. Try removing a filter.</p>
      ) : (
        <ul className="mt-4 grid gap-x-10 md:grid-cols-2" data-restaurant-list>
          {results.map((r) => (
            <li key={r.name} className="border-b border-border py-5" data-cuisine={r.cuisine} data-setting={r.setting} data-area={r.area} data-price={r.price}>
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-serif text-xl leading-tight">{r.name}</p>
                <span className="shrink-0 text-sm tabular-nums text-graphite" aria-label={r.price === 4 ? "Very expensive" : "Expensive"}>
                  {"$".repeat(r.price)}
                </span>
              </div>
              <p className="mt-1 text-sm text-graphite">
                {r.neighborhood}
                <span className="text-stone"> · {CUISINE_LABEL.get(r.cuisine)}</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{r.note}</p>
              <p className="mt-2 text-[0.6875rem] uppercase tracking-[0.16em] text-steel">{SETTING_LABEL.get(r.setting)}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
      <p className="w-20 shrink-0 pt-2 text-[0.6875rem] uppercase tracking-[0.16em] text-stone">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  title,
  filter,
  value,
  children,
}: {
  active: boolean;
  onClick: () => void;
  title?: string;
  filter: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      data-filter={filter}
      data-value={value}
      aria-pressed={active}
      title={title}
      onClick={onClick}
      className={cn(
        "inline-flex h-8 items-center whitespace-nowrap border px-3 text-[0.6875rem] uppercase tracking-[0.14em] transition-colors",
        active ? "border-ink bg-ink text-paper" : "border-border bg-paper text-graphite hover:border-stone",
      )}
    >
      {children}
    </button>
  );
}
