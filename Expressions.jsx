import { useMemo, useState } from "react";
import { Search, Volume2, ChevronDown, ChevronUp, Clapperboard } from "lucide-react";
import { expressionCategories, movieExpressions } from "./expressions.js";

export default function Expressions() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(null);

  const visible = useMemo(() => {
    return movieExpressions.filter(item => {
      const matchesCategory =
        category === "all" || item.category === category;

      const searchable =
        `${item.phrase} ${item.meaning} ${item.example}`.toLowerCase();

      return matchesCategory && searchable.includes(query.toLowerCase());
    });
  }, [category, query]);

  const speak = phrase => {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section className="content">
      <div className="section-heading">
        <div>
          <h2>Movie &amp; Series English</h2>
          <p>عبارت‌هایی که در فیلم‌ها و سریال‌ها زیاد می‌شنوی.</p>
        </div>
        <span className="soft-badge">{visible.length} عبارت</span>
      </div>

      <div className="search-box">
        <Search size={18} />
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="جست‌وجوی عبارت یا معنی..."
        />
      </div>

      <div style={{
        display: "flex",
        gap: 8,
        flexWrap: "wrap",
        marginBottom: 18
      }}>
        {expressionCategories.map(item => (
          <button
            key={item.id}
            onClick={() => setCategory(item.id)}
            style={{
              border: "1px solid " +
                (category === item.id ? "#315f96" : "#e5eaf1"),
              background: category === item.id ? "#315f96" : "white",
              color: category === item.id ? "white" : "#526176",
              borderRadius: 22,
              padding: "8px 13px",
              fontSize: 11
            }}
          >
            {item.id === "all" ? item.label : item.fa}
          </button>
        ))}
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
        gap: 12
      }}>
        {visible.map(item => {
          const expanded = openId === item.id;

          return (
            <article
              key={item.id}
              style={{
                background: "white",
                border: "1px solid #e8edf3",
                borderRadius: 13,
                padding: 17
              }}
            >
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 8
              }}>
                <span className="level-tag">
                  {expressionCategories.find(
                    c => c.id === item.category
                  )?.label}
                </span>

                <button
                  onClick={() => speak(item.phrase)}
                  aria-label="Play pronunciation"
                  style={{
                    border: 0,
                    background: "#edf3fb",
                    color: "#587da9",
                    borderRadius: 20,
                    padding: 8
                  }}
                >
                  <Volume2 size={17} />
                </button>
              </div>

              <h3 style={{
                direction: "ltr",
                textAlign: "left",
                fontSize: 19,
                margin: "17px 0 4px",
                color: "#26364c"
              }}>
                {item.phrase}
              </h3>

              <div style={{
                direction: "ltr",
                textAlign: "left",
                fontSize: 11,
                color: "#929dad",
                marginBottom: 12
              }}>
                {item.pronunciation}
              </div>

              <p style={{
                fontSize: 13,
                lineHeight: 1.9,
                margin: "0 0 12px",
                color: "#344054"
              }}>
                {item.meaning}
              </p>

              <div style={{
                fontSize: 10,
                color: "#8b95a7",
                marginBottom: 12
              }}>
                لحن و کاربرد: {item.tone}
              </div>

              {expanded && (
                <div style={{
                  background: "#f7f9fc",
                  borderRadius: 9,
                  padding: 12,
                  marginBottom: 12
                }}>
                  <p style={{
                    direction: "ltr",
                    textAlign: "left",
                    fontSize: 12,
                    lineHeight: 1.8,
                    margin: "0 0 7px",
                    color: "#344054"
                  }}>
                    {item.example}
                  </p>

                  <p style={{
                    fontSize: 11,
                    lineHeight: 1.8,
                    margin: 0,
                    color: "#8b95a7"
                  }}>
                    {item.translation}
                  </p>
                </div>
              )}

              <button
                onClick={() => setOpenId(expanded ? null : item.id)}
                style={{
                  border: 0,
                  background: "transparent",
                  color: "#5278a7",
                  fontSize: 11,
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  padding: 0
                }}
              >
                {expanded ? "بستن مثال" : "مشاهده مثال"}
                {expanded
                  ? <ChevronUp size={15} />
                  : <ChevronDown size={15} />}
              </button>
            </article>
          );
        })}
      </div>

      {!visible.length && (
        <div className="empty-state">
          <div className="big-icon">
            <Clapperboard size={30} />
          </div>
          <h2>عبارتی پیدا نشد</h2>
          <p>عبارت دیگری جست‌وجو کن یا دسته‌بندی را تغییر بده.</p>
        </div>
      )}
    </section>
  );
              }
                     
