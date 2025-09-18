import React, { useEffect, useState } from "react";
import AddOrEditPostForm from "./AddPostForm";
import styles from "./Layout.module.css";

type Post = {
  id: number;
  title: string;
  image: string;
  date: string;
  content: string;
  status: boolean;
};

const Layout = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const searchTimer = React.useRef<number | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [editPost, setEditPost] = useState<Post | null>(null);
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const fetchPosts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:3000/list-post");
      if (!res.ok) throw new Error("Lỗi khi lấy dữ liệu");
      const data = await res.json();
      setPosts(data);
      setAllPosts(data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg || "Lỗi không xác định");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Debounced search: watch searchTerm
  useEffect(() => {
    // clear previous timer
    if (searchTimer.current) {
      clearTimeout(searchTimer.current);
      searchTimer.current = null;
    }

    // debounce request
    searchTimer.current = window.setTimeout(async () => {
      const q = searchTerm.trim();
      if (!q) {
        setIsSearching(false);
        fetchPosts();
        return;
      }
      setIsSearching(true);
      setError("");
      try {
        const url = `http://localhost:3000/list-post?q=${encodeURIComponent(q)}`;
        console.log("Searching:", url);
        const res = await fetch(url);
        if (!res.ok) throw new Error("Lỗi khi tìm kiếm");
        const data = await res.json();
        console.log("Search result count:", data.length, data);
        if (data.length > 0) {
          setPosts(data);
        } else {
          // fallback to client-side filter (in case server query doesn't match)
          const qLower = q.toLowerCase();
          const local = allPosts.filter((p) => p.title.toLowerCase().includes(qLower));
          console.log("Fallback local filter count:", local.length, local);
          setPosts(local);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.error("Search error:", err);
        setError(msg || "Lỗi khi tìm kiếm");
      } finally {
        setIsSearching(false);
      }
    }, 400);

    return () => {
      if (searchTimer.current) {
        clearTimeout(searchTimer.current);
        searchTimer.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  return (
    <div className={styles.container}>
      {(showAdd || editPost) && (
        <div className={styles.overlay}>
          <AddOrEditPostForm
            onClose={() => {
              setShowAdd(false);
              setEditPost(null);
            }}
            onSuccess={() => {
              setShowAdd(false);
              setEditPost(null);
              fetchPosts();
            }}
            post={editPost}
          />
        </div>
      )}
      <form className={styles.header} onSubmit={(e) => e.preventDefault()}>
        <div className={styles.searchGroup}>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
              }
            }}
            placeholder="Nhập từ khóa tìm kiếm"
            className={styles.input}
          />
          <select className={styles.select}>
            <option>Lọc bài viết</option>
          </select>
        </div>
        <button className={styles.addBtn} onClick={() => setShowAdd(true)}>
          Thêm mới bài viết
        </button>
      </form>
      {loading ? (
        <div className={styles.centerText}>Đang tải dữ liệu...</div>
      ) : error ? (
        <div className={styles.error}>{error}</div>
      ) : isSearching ? (
        <div className={styles.centerText}>Đang tìm kiếm...</div>
      ) : posts.length === 0 ? (
        <div className={styles.centerText}>Không có kết quả tìm kiếm</div>
      ) : (
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th className={styles.th}>STT</th>
              <th className={styles.th}>Tiêu đề</th>
              <th className={styles.th}>Hình ảnh</th>
              <th className={styles.th}>Ngày viết</th>
              <th className={styles.th}>Trạng thái</th>
              <th className={styles.th}>Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post, idx) => (
              <tr key={post.id}>
                <td className={styles.td} style={{ textAlign: "center" }}>
                  {idx + 1}
                </td>
                <td className={styles.td}>{post.title}</td>
                <td className={styles.td} style={{ textAlign: "center" }}>
                  <img
                    src={post.image}
                    alt={post.title}
                    className={styles.img}
                  />
                </td>
                <td className={styles.td} style={{ textAlign: "center" }}>
                  {post.date}
                </td>
                <td className={styles.td} style={{ textAlign: "center" }}>
                  <span
                    className={post.status ? styles.status : `${styles.status} ${styles.statusDraft}`}
                  >
                    {post.status ? "Đã xuất bản" : "Ngừng  xuất bản"}
                  </span>
                </td>
                <td className={styles.td} style={{ textAlign: "center" }}>
                  <button
                    className={`${styles.actionBtn} ${styles.blockBtn}`}
                    onClick={() => {
                      setSelectedPost(post);
                      setShowBlockModal(true);
                    }}
                  >
                    {post.status ? "Chặn" : "Bỏ chặn"}
                  </button>
                  <button
                    className={`${styles.actionBtn} ${styles.editBtn}`}
                    onClick={() => setEditPost(post)}
                  >
                    Sửa
                  </button>
                  <button className={`${styles.actionBtn} ${styles.deleteBtn}`}>
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal xác nhận chặn/bỏ chặn */}
      {showBlockModal && selectedPost && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.15)",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 8,
              padding: 0,
              minWidth: 400,
              minHeight: 220,
              boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
              textAlign: "left",
              position: "relative",
              border: "1px solid #e0e0e0",
              top: -100,
            }}
          >
            {/* Nút đóng góc phải */}
            <button
              onClick={() => {
                setShowBlockModal(false);
                setSelectedPost(null);
              }}
              style={{
                position: "absolute",
                top: 14,
                right: 18,
                background: "none",
                border: "none",
                fontSize: 22,
                color: "#222",
                cursor: "pointer",
                zIndex: 2,
              }}
              aria-label="Đóng"
            >
              &times;
            </button>
            <div style={{ padding: "28px 32px 0 32px" }}>
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>
                Xác nhận
              </h3>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
                <span style={{ color: "#faad14", fontSize: 22 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#faad14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" fill="#fffbe6" /><path d="M12 8v4" /><circle cx="12" cy="16" r="1.2" /></svg>
                </span>
                <span style={{ fontSize: 16, color: "#222" }}>
                  Bạn có chắc chắn muốn {selectedPost.status ? "ngừng xuất bản" : "xuất bản lại"} bài viết ?
                </span>
              </div>
            </div>
            <hr style={{ border: 0, borderTop: "1px solid #eee", margin: "18px 0 0 0" }} />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, padding: "18px 32px 24px 32px" }}>
              <button
                style={{
                  padding: "8px 24px",
                  borderRadius: 6,
                  border: "1px solid #ccc",
                  background: "#fff",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
                onClick={() => {
                  setShowBlockModal(false);
                  setSelectedPost(null);
                }}
              >
                Hủy
              </button>
              <button
                style={{
                  padding: "8px 24px",
                  borderRadius: 6,
                  border: "none",
                  background: "#1677ff",
                  color: "#fff",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
                onClick={async () => {
                  if (!selectedPost) return;
                  // Gọi API cập nhật trạng thái
                  await fetch(`http://localhost:3000/list-post/${selectedPost.id}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ status: !selectedPost.status }),
                  });
                  setShowBlockModal(false);
                  setSelectedPost(null);
                  fetchPosts();
                }}
              >
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;
