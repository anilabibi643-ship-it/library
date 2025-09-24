"use client";

import { useState } from "react";

type Book = {
  id: number;
  title: string;
  author: string;
  category: "Fiction" | "Science" | "History" | "Technology";
  description: string;
};

const BOOKS: Book[] = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "Fiction",
    description: "Classic American novel set in the Jazz Age.",
  },
  {
    id: 2,
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    category: "Science",
    description: "Exploration of cosmology and the universe.",
  },
  {
    id: 3,
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    category: "History",
    description: "Story of humanity from the Stone Age to today.",
  },
  {
    id: 4,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Technology",
    description: "Guide to writing readable and maintainable code.",
  },
];

export default function ELibraryPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"All" | Book["category"]>("All");
  const [readingList, setReadingList] = useState<Book[]>([]);

  const categories: ("All" | Book["category"])[] = ["All", "Fiction", "Science", "History", "Technology"];

  const filtered = BOOKS.filter((b) => {
    const matchesSearch =
      search.trim() === "" ||
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || b.category === category;
    return matchesSearch && matchesCategory;
  });

  const addToReadingList = (book: Book) => {
    if (readingList.find((x) => x.id === book.id)) return;
    setReadingList((prev) => [...prev, book]);
  };

  const removeFromReadingList = (id: number) => {
    setReadingList((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
        background: "#f9fafb",
        padding: 28,
      }}
    >
      <header
        style={{
          maxWidth: 1100,
          margin: "0 auto 20px",
          padding: 16,
          borderRadius: 12,
          background: "linear-gradient(90deg,#ffffff,#f1f9f9)",
          border: "3px solid #2563eb",
          textAlign: "center",
        }}
      >
        <h1 style={{ margin: 0, fontSize: 32, fontWeight: 800, color: "#1e3a8a" }}>
          📚 E-Library — Read, Learn, Explore
        </h1>
        <p style={{ marginTop: 6, color: "#374151" }}>
          Browse digital books, add them to your reading list, and start learning.
        </p>
      </header>

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 320px",
          gap: 18,
        }}
      >
        {/* Left: Book Catalog */}
        <section>
          <div style={{ marginBottom: 12, display: "flex", gap: 10 }}>
            <input
              type="text"
              placeholder="Search by title or author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #dbeafe" }}
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              style={{ padding: 10, borderRadius: 8, border: "1px solid #dbeafe" }}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
              gap: 14,
            }}
          >
            {filtered.map((b) => (
              <article
                key={b.id}
                style={{
                  background: "white",
                  borderRadius: 10,
                  padding: 14,
                  border: "2px solid #e6eef0",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ fontWeight: 800, color: "#111827" }}>{b.title}</div>
                <div style={{ color: "#6b7280", fontSize: 14 }}>by {b.author}</div>
                <div style={{ color: "#2563eb", fontSize: 13 }}>{b.category}</div>
                <div style={{ fontSize: 13, color: "#374151" }}>{b.description}</div>
                <button
                  onClick={() => addToReadingList(b)}
                  style={{
                    marginTop: "auto",
                    padding: "8px 10px",
                    background: "#2563eb",
                    color: "white",
                    border: "none",
                    borderRadius: 8,
                    cursor: "pointer",
                    fontWeight: 700,
                  }}
                >
                  + Add to Reading List
                </button>
              </article>
            ))}
            {filtered.length === 0 && (
              <div style={{ gridColumn: "1/-1", textAlign: "center", padding: 20, color: "#6b7280" }}>
                No books found.
              </div>
            )}
          </div>
        </section>

        {/* Right: Reading List */}
        <aside style={{ position: "sticky", top: 20 }}>
          <div
            style={{
              background: "white",
              padding: 16,
              borderRadius: 10,
              border: "3px solid #93c5fd",
            }}
          >
            <h3 style={{ margin: 0, color: "#1e3a8a" }}>📖 Reading List</h3>
            <div style={{ marginTop: 8, color: "#6b7280", fontSize: 13 }}>
              {readingList.length} book(s)
            </div>

            <div style={{ marginTop: 12, display: "grid", gap: 8 }}>
              {readingList.length === 0 ? (
                <div
                  style={{
                    padding: 10,
                    borderRadius: 8,
                    background: "#f0f9ff",
                    color: "#2563eb",
                  }}
                >
                  Your reading list is empty.
                </div>
              ) : (
                readingList.map((b) => (
                  <div
                    key={b.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: 8,
                      border: "1px solid #e6eef0",
                      borderRadius: 8,
                      background: "#f9fafb",
                    }}
                  >
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{b.title}</div>
                    <button
                      onClick={() => removeFromReadingList(b.id)}
                      style={{
                        padding: "6px 8px",
                        background: "#ef4444",
                        color: "white",
                        border: "none",
                        borderRadius: 6,
                        cursor: "pointer",
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
