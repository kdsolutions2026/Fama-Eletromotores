"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { categories } from "@/lib/catalog";
import { CategoryCard } from "./category-card";

export function CategoryCarousel() {
  const rail = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const lastPosition = categories.length - 1;

  function move(direction: -1 | 1) {
    const element = rail.current;
    const card = element?.children.item(position + direction) as HTMLElement | null;
    const first = element?.firstElementChild as HTMLElement | null;
    if (element && card && first) {
      element.scrollTo({
        left: card.offsetLeft - first.offsetLeft,
        behavior: "instant",
      });
    }
  }
  function updatePosition(element: HTMLDivElement) {
    const first = element.firstElementChild as HTMLElement | null;
    const second = element.children.item(1) as HTMLElement | null;
    const end = element.scrollWidth - element.clientWidth;
    if (!first || !second || end <= 0) {
      setPosition(0);
      return;
    }
    const step = second.offsetLeft - first.offsetLeft;
    const nearest = Math.round(element.scrollLeft / step);
    const nextPosition =
      element.scrollLeft >= end - 1 ? lastPosition : nearest;
    setPosition(Math.min(lastPosition, Math.max(0, nextPosition)));
  }
  return (
    <div
      className="category-carousel"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Categorias de equipamentos"
    >
      <div
        ref={rail}
        onScroll={(event) => updatePosition(event.currentTarget)}
        className="category-grid"
      >
        {categories.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
      {categories.length > 1 && (
        <div className="carousel-controls">
          <button
            type="button"
            className="icon-button"
            aria-label="Categoria anterior"
            onClick={() => move(-1)}
            disabled={position === 0}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <span aria-live="polite">
            {position + 1} de {categories.length}
          </span>
          <button
            type="button"
            className="icon-button"
            aria-label="Próxima categoria"
            onClick={() => move(1)}
            disabled={position === lastPosition}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
