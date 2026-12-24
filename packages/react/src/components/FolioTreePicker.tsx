import { getLocalizedLabel, toFolioIri, type FolioClass, type FolioLocale } from "@folio-ontology/core";
import { useMemo, useState, type KeyboardEvent } from "react";
import { useFolioTree, type FolioTreeItem } from "../hooks/useFolioTree.js";
import { useFolioClient, useFolioLocale } from "../provider.js";

export interface FolioTreePickerProps {
  rootIri?: string | null;
  locale?: FolioLocale;
  className?: string;
  onSelect?: (payload: { iri: string; concept: FolioClass | FolioTreeItem }) => void;
}

export function FolioTreePicker({
  rootIri = null,
  locale,
  className,
  onSelect,
}: FolioTreePickerProps) {
  const client = useFolioClient();
  const resolvedLocale = useFolioLocale(locale);
  const [selectedIri, setSelectedIri] = useState<string | null>(null);
  const tree = useFolioTree({ rootIri, selectedIri });

  async function selectItem(item: FolioTreeItem) {
    setSelectedIri(item.iri);
    try {
      const concept = await client.getClass(item.iri);
      onSelect?.({ iri: toFolioIri(concept.iri), concept });
    } catch {
      onSelect?.({ iri: toFolioIri(item.iri), concept: item });
    }
  }

  return (
    <div className={["folio-tree", className].filter(Boolean).join(" ")}>
      <nav className="folio-tree__breadcrumbs" aria-label="FOLIO taxonomy path">
        <button
          type="button"
          className="folio-tree__crumb"
          onClick={() => setSelectedIri(null)}
        >
          FOLIO
        </button>
        {tree.path.map((segment) => (
          <span key={segment.iri} className="folio-tree__crumb-wrap">
            <span aria-hidden="true">/</span>
            <button
              type="button"
              className="folio-tree__crumb"
              onClick={() => {
                setSelectedIri(segment.iri);
                void tree.expand(segment.iri);
              }}
            >
              {segment.label}
            </button>
          </span>
        ))}
      </nav>
      {tree.loading ? <p className="folio-tree__status">Loading taxonomy…</p> : null}
      {tree.error ? <p className="folio-tree__status">{tree.error.message}</p> : null}
      <ul className="folio-tree__list" role="tree" aria-label="FOLIO taxonomy">
        {tree.roots.map((item) => (
          <TreeNode
            key={item.iri}
            item={item}
            depth={1}
            tree={tree}
            selectedIri={selectedIri}
            locale={resolvedLocale}
            onSelect={selectItem}
          />
        ))}
      </ul>
    </div>
  );
}

function TreeNode({
  item,
  depth,
  tree,
  selectedIri,
  locale,
  onSelect,
}: {
  item: FolioTreeItem;
  depth: number;
  tree: ReturnType<typeof useFolioTree>;
  selectedIri: string | null;
  locale: FolioLocale;
  onSelect: (item: FolioTreeItem) => void;
}) {
  const expanded = tree.expanded.has(item.iri);
  const children = tree.childrenByIri[item.iri] ?? [];
  const label = item.label || getLocalizedLabel({ label: item.label }, locale);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight" && item.hasChildren) {
      event.preventDefault();
      void tree.expand(item.iri);
    } else if (event.key === "ArrowLeft" && expanded) {
      event.preventDefault();
      tree.collapse(item.iri);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(item);
    }
  }

  const selected = selectedIri === item.iri;
  const childList = useMemo(() => children, [children]);

  return (
    <li
      role="treeitem"
      aria-expanded={item.hasChildren ? expanded : undefined}
      aria-selected={selected}
      aria-level={depth}
      className="folio-tree__item"
    >
      <div
        className="folio-tree__row"
        tabIndex={0}
        data-selected={selected ? "true" : "false"}
        onKeyDown={onKeyDown}
      >
        {item.hasChildren ? (
          <button
            type="button"
            className="folio-tree__toggle"
            aria-label={expanded ? `Collapse ${label}` : `Expand ${label}`}
            onClick={() => void tree.toggle(item.iri)}
          >
            {expanded ? "▾" : "▸"}
          </button>
        ) : (
          <span className="folio-tree__toggle folio-tree__toggle--leaf" aria-hidden="true">
            •
          </span>
        )}
        <button
          type="button"
          className="folio-tree__label"
          onClick={() => onSelect(item)}
        >
          {label}
        </button>
      </div>
      {item.definition ? (
        <p className="folio-tree__definition">{item.definition}</p>
      ) : null}
      {expanded ? (
        <ul className="folio-tree__list" role="group">
          {childList.map((child) => (
            <TreeNode
              key={child.iri}
              item={child}
              depth={depth + 1}
              tree={tree}
              selectedIri={selectedIri}
              locale={locale}
              onSelect={onSelect}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}
