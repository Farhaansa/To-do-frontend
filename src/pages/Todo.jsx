import { useEffect, useRef, useState, useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const apiUrl = import.meta.env.VITE_API;

/* ─────────────────────────────────────────────────
   TypewriterText
   Renders `text` character by character. Shows blinking
   ink cursor during animation, hides it on complete.
───────────────────────────────────────────────── */
function TypewriterText({ text, speed = 40, onComplete }) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);
  const iv = useRef(null);

  useEffect(() => {
    if (!text) return;
    setShown("");
    setDone(false);
    let i = 0;
    iv.current = setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(iv.current);
        setDone(true);
        onComplete?.();
      }
    }, speed);
    return () => clearInterval(iv.current);
  }, [text, speed]);

  return (
    <span>
      {shown}
      {!done && <span className="ink-cursor" />}
    </span>
  );
}

/* ─────────────────────────────────────────────────
   Highlight helper — wraps matching portions in <mark>
───────────────────────────────────────────────── */
function HighlightText({ text = "", query = "" }) {
  if (!query.trim()) return <span>{text}</span>;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((p, i) =>
        regex.test(p)
          ? <mark key={i} className="nb-mark">{p}</mark>
          : <span key={i}>{p}</span>
      )}
    </span>
  );
}

/* ─────────────────────────────────────────────────
   TodoRow — single line on the ruled paper
   Backend todo shape: { _id, title, desc, completed? }
───────────────────────────────────────────────── */
function TodoRow({ todo, onDelete, onToggle, searchQuery, delay, isNew, onNewDone }) {
  const [checked, setChecked] = useState(todo.completed || false);

  async function handleCheck() {
    const next = !checked;
    setChecked(next);
    try {
      // PUT /api/marktodo — backend endpoint for marking
      await axios.put(
        `${apiUrl}/api/marktodo`,
        { _id: todo._id, completed: next },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
    } catch {
      // revert optimistic update silently
      setChecked(!next);
    }
    onToggle?.();
  }

  return (
    <div
      className="todo-row flex items-center gap-3 px-4 py-0"
      style={{
        paddingLeft: "88px",
        paddingRight: "16px",
        minHeight: "32px",
        lineHeight: "32px",
        animation: `lineWriteIn 0.28s ease ${delay}ms forwards`,
        opacity: 0,
      }}
    >
      {/* Ink checkbox */}
      <input
        type="checkbox"
        checked={checked}
        onChange={handleCheck}
        className="ink-check"
        title="Mark done"
      />

      {/* Content */}
      <div className="flex-1 min-w-0 leading-8">
        {isNew ? (
          <span
            className="font-hand text-xl font-semibold"
            style={{ color: "var(--accent)" }}
          >
            <TypewriterText text={todo.title} speed={42} onComplete={onNewDone} />
          </span>
        ) : (
          <>
            <span
              className="font-hand text-xl font-semibold"
              style={{
                color: "var(--ink)",
                textDecoration: checked ? "line-through" : "none",
                opacity: checked ? 0.45 : 1,
                transition: "all 0.25s",
              }}
            >
              <HighlightText text={todo.title} query={searchQuery} />
            </span>
            {todo.desc && (
              <span
                className="font-hand text-base ml-2"
                style={{
                  color: "var(--ink-faint)",
                  textDecoration: checked ? "line-through" : "none",
                  opacity: checked ? 0.35 : 0.75,
                  transition: "all 0.25s",
                }}
              >
                — <HighlightText text={todo.desc} query={searchQuery} />
              </span>
            )}
          </>
        )}
      </div>

      {/* Delete button — slides in on hover */}
      <button
        onClick={() => onDelete(todo._id)}
        className="delete-btn text-danger text-base hover:scale-125 transition-transform ml-1 flex-shrink-0"
        title="Delete"
        aria-label="Delete todo"
      >
        ✕
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────────
   Main Todo page
───────────────────────────────────────────────── */
export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [newTodo, setNewTodo] = useState(null);   // the just-created todo (typewriter)
  const [loading, setLoading] = useState(true);
  const titleRef = useRef(null);

  const token = localStorage.getItem("token");
  const AUTH = { headers: { Authorization: `Bearer ${token}` } };

  /* ── Fetch todos from GET /api/gettodos ─────────── */
  const fetchTodos = useCallback(() => {
    axios
      .get(`${apiUrl}/api/gettodos`, AUTH)
      .then(r => setTodos(r.data.list || []))
      .catch(err => {
        if (err.response?.status === 401)
          toast.error("Session expired — please log in again.");
      })
      .finally(() => setLoading(false));
  }, [token]);

  useEffect(() => { fetchTodos(); }, [fetchTodos]);

  /* Focus title input when add form opens */
  useEffect(() => {
    if (showAdd) setTimeout(() => titleRef.current?.focus(), 60);
  }, [showAdd]);

  /* ── Create todo via POST /api/createtodo ───────── */
  async function handleCreate(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    const payload = { title: title.trim(), desc: desc.trim() };
    try {
      await axios.post(`${apiUrl}/api/createtodo`, payload, {
        ...AUTH,
        headers: { ...AUTH.headers, "Content-Type": "application/json" },
      });
      // Optimistically show typewriter for new entry
      setNewTodo({ _id: `new-${Date.now()}`, title: payload.title, desc: payload.desc });
      setTitle("");
      setDesc("");
      setShowAdd(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create todo.");
    } finally {
      setSubmitting(false);
    }
  }

  /* ── Delete todo via DELETE /api/removetodo ──────── */
  async function handleDelete(todoId) {
    // Optimistic removal
    setTodos(prev => prev.filter(t => t._id !== todoId));
    try {
      const r = await axios.delete(`${apiUrl}/api/removetodo`, {
        ...AUTH,
        headers: { ...AUTH.headers, "Content-Type": "application/json" },
        data: { _id: todoId },
      });
      toast.success(r.data?.message || "Todo removed.");
    } catch {
      toast.error("Delete failed — please try again.");
      fetchTodos(); // re-sync on failure
    }
  }

  /* After typewriter finishes, move new todo into the list */
  function handleNewTodoDone() {
    setNewTodo(null);
    fetchTodos();
  }

  /* ── Filtering ─────────────────────────────────── */
  const q = searchQuery.trim().toLowerCase();
  const isSearch = q.length > 0;
  const displayed = isSearch
    ? todos.filter(t =>
      t.title?.toLowerCase().includes(q) ||
      t.desc?.toLowerCase().includes(q)
    )
    : todos;

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric",
  });

  /* ── Render ───────────────────────────────────── */
  return (
    <div className="max-w-3xl mx-auto py-4 sm:py-8 px-2 sm:px-0">
      {/* ── Notebook ────────────────────────────────── */}
      <div
        className="nb-open rounded-2xl overflow-hidden"
        style={{ boxShadow: "0 30px 80px -10px rgba(0,0,0,0.65), 0 8px 30px rgba(0,0,0,0.4)" }}
      >
        {/* Cover */}
        <div className="nb-cover px-5 sm:px-7 py-4 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <span className="text-xl sm:text-2xl select-none">📓</span>
            <span className="font-hand font-bold text-xl sm:text-2xl text-white tracking-wide">
              My To-Do Notebook
            </span>
          </div>
          <span className="font-hand text-white/60 text-sm sm:text-base hidden sm:block">{today}</span>
        </div>

        {/* Spiral rings */}
        <div className="nb-rings">
          {Array.from({ length: 22 }).map((_, i) => (
            <div key={i} className="nb-ring" />
          ))}
        </div>

        {/* ── Paper ─────────────────────────────────── */}
        <div
          className="nb-paper"
          style={{
            minHeight: "540px",
            borderRadius: "0 0 16px 16px",
          }}
        >
          {/* ── Toolbar row ──────────────────────────── */}
          <div
            className="flex items-center gap-2 sm:gap-3"
            style={{ padding: "8px 16px 4px 88px" }}
          >
            {/* Search */}
            <div className="flex-1 relative">
              <span
                className="absolute left-0 top-1/2 -translate-y-1/2 text-inkFaint"
                style={{ fontSize: "0.95rem" }}
              >
                🔍
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search your todos…"
                className="nb-input pl-6 font-hand text-lg text-ink placeholder:text-inkFaint"
                style={{ lineHeight: "32px" }}
              />
            </div>

            {/* Add button */}
            <button
              onClick={() => { setShowAdd(v => !v); setTitle(""); setDesc(""); }}
              className="btn-accent text-sm px-3.5 py-1.5 rounded-full whitespace-nowrap flex-shrink-0"
            >
              {showAdd ? "✕ Cancel" : "+ Add Todo"}
            </button>
          </div>

          {/* ── Add Form ────────────────────────────── */}
          {showAdd && (
            <div
              className="slide-down"
              style={{ paddingLeft: "88px", paddingRight: "16px", paddingBottom: "6px" }}
            >
              <form onSubmit={handleCreate} className="space-y-0.5">
                {/* Live preview as user types — displayed on the actual paper line */}
                <input
                  ref={titleRef}
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="What needs to be done?"
                  className="nb-input text-xl font-hand font-semibold text-ink placeholder:text-inkFaint"
                  style={{ lineHeight: "32px" }}
                />
                <input
                  type="text"
                  value={desc}
                  onChange={e => setDesc(e.target.value)}
                  placeholder="Add a note (optional)…"
                  className="nb-input text-lg font-hand text-inkFaint placeholder:text-inkFaint/60"
                  style={{ lineHeight: "32px" }}
                />
                <div className="flex justify-end" style={{ paddingTop: "4px", paddingBottom: "4px" }}>
                  <button
                    type="submit"
                    disabled={submitting || !title.trim()}
                    className="btn-accent text-sm px-5 py-1.5 rounded-full"
                  >
                    {submitting
                      ? <span className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Saving…
                      </span>
                      : "Save to notebook ✍️"
                    }
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ── Search label ─────────────────────────── */}
          {isSearch && (
            <div
              className="font-hand text-sm italic text-inkFaint search-active-label"
              style={{ paddingLeft: "88px", paddingRight: "16px", lineHeight: "28px" }}
            >
              {displayed.length} result{displayed.length !== 1 ? "s" : ""} for &quot;{searchQuery}&quot;
            </div>
          )}

          {/* ── New todo typewriter entry ─────────────── */}
          {newTodo && (
            <TodoRow
              todo={newTodo}
              onDelete={() => setNewTodo(null)}
              searchQuery=""
              delay={0}
              isNew
              onNewDone={handleNewTodoDone}
            />
          )}

          {/* ── Loading state ────────────────────────── */}
          {loading && (
            <div style={{ paddingLeft: "88px", lineHeight: "64px", paddingTop: "16px" }}>
              <span className="font-hand text-xl text-inkFaint italic">
                Opening notebook
                <span className="inline-flex gap-0.5 ml-1">
                  {[0, 1, 2].map(i => (
                    <span
                      key={i}
                      className="inline-block w-1 h-1 rounded-full bg-inkFaint animate-bounce"
                      style={{ animationDelay: `${i * 150}ms` }}
                    />
                  ))}
                </span>
              </span>
            </div>
          )}

          {/* ── Todo lines ───────────────────────────── */}
          {!loading && displayed.length === 0 && !newTodo && (
            <div
              className="font-hand text-xl text-inkFaint italic text-center"
              style={{ padding: "48px 16px", lineHeight: "1.6" }}
            >
              {isSearch ? `No todos match "${searchQuery}"` : "No todos yet — add your first one! ✍️"}
            </div>
          )}

          {!loading && displayed.map((todo, i) => (
            <TodoRow
              key={todo._id}
              todo={todo}
              onDelete={handleDelete}
              onToggle={fetchTodos}
              searchQuery={searchQuery}
              delay={i * 35}
            />
          ))}

          {/* Filler blank lines */}
          {!loading && Array.from({ length: Math.max(0, 7 - displayed.length - (newTodo ? 1 : 0)) }).map((_, i) => (
            <div
              key={`fill-${i}`}
              aria-hidden="true"
              style={{ minHeight: "32px", lineHeight: "32px" }}
            />
          ))}
        </div>
      </div>

      {/* Desk shadow below notebook */}
      <div
        className="mx-8 h-6 rounded-b-full"
        style={{ background: "radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 75%)" }}
      />
    </div>
  );
}