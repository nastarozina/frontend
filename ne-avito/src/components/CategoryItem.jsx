import { useEffect, useMemo, useState } from "react";
import "./styles/CategoryItem.css";

const subtreeContains = (categoriesByParent, rootId, targetId) => {
  if (!targetId) return false;

  const stack = [rootId];

  while (stack.length > 0) {
    const id = stack.pop();

    for (const child of categoriesByParent?.get(id) ?? []) {
      if (child.id === targetId) return true;

      stack.push(child.id);
    }
  }

  return false;
};

export default function CategoryItem({
  category,
  categoriesByParent,
  selectedCategory,
  onSelect,
}) {
  const children = categoriesByParent.get(category.id) ?? [];

  const containsSelected = useMemo(
    () => subtreeContains(categoriesByParent, category.id, selectedCategory),
    [categoriesByParent, category.id, selectedCategory],
  );

  const [isExpanded, setIsExpanded] = useState(containsSelected);

  useEffect(() => {
    if (containsSelected) setIsExpanded(true);
  }, [containsSelected]);

  return (
    <div
      className={`category ${selectedCategory === category.id ? "selected" : ""}`}
    >
      <div
        className="category-name"
        onClick={() => {
          setIsExpanded(!isExpanded);
          onSelect(category.id);
        }}
      >
        {category.name}

        {children.length > 0 && <span>{isExpanded ? " ▼" : " ▶"}</span>}
      </div>

      {isExpanded && (
        <div className="category-children">
          {children.map((child) => (
            <CategoryItem
              key={child.id}
              category={child}
              categoriesByParent={categoriesByParent}
              selectedCategory={selectedCategory}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}
