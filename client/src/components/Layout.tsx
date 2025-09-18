import { useEffect, useState } from "react";
import AddPostForm from "./AddPostForm";
import styles from "./Layout.module.css";

type Post = {
  id: number;
  title: string;
  image: string;
  date: string;
  status: string;
};

const Layout = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  const fetchPosts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:3000/list-post");
      if (!res.ok) throw new Error("Lỗi khi lấy dữ liệu");
      const data = await res.json();
      setPosts(data);
    } catch (err: any) {
      setError(err.message || "Lỗi không xác định");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className={styles.container}>
      {showAdd && (
        <div className={styles.overlay}>
          <AddPostForm
            onClose={() => setShowAdd(false)}
            // Sau này có thể truyền onSuccess={() => { setShowAdd(false); fetchPosts(); }}
          />
        </div>
      )}
      <div className={styles.header}>
        <div className={styles.searchGroup}>
          <input
            type="text"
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
      </div>
      {loading ? (
        <div className={styles.centerText}>Đang tải dữ liệu...</div>
      ) : error ? (
        <div className={styles.error}>{error}</div>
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
                  <span className={styles.status}>{post.status}</span>
                </td>
                <td className={styles.td} style={{ textAlign: "center" }}>
                  <button className={`${styles.actionBtn} ${styles.blockBtn}`}>
                    Chặn
                  </button>
                  <button className={`${styles.actionBtn} ${styles.editBtn}`}>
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
    </div>
  );
};

export default Layout;
