import React, { useState, useEffect } from "react";
import MDEditor from "@uiw/react-md-editor";

type Post = {
  id: number;
  title: string;
  image: string;
  content: string;
  date: string;
  status: boolean;
};

interface AddOrEditPostFormProps {
  onClose?: () => void;
  onSuccess?: () => void;
  post?: Post | null;
}

const AddOrEditPostForm = ({ onClose, onSuccess, post }: AddOrEditPostFormProps) => {
  const [title, setTitle] = useState(post?.title || "");
  const [image, setImage] = useState(post?.image || "");
  const [content, setContent] = useState<string | undefined>(post?.content || "");
  const [error, setError] = useState("");
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const isEdit = !!post;

  // Lấy danh sách bài viết để kiểm tra trùng tên
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  useEffect(() => {
    fetch("http://localhost:3000/list-post")
      .then((res) => res.json())
      .then((data) => setAllPosts(data));
  }, [showErrorModal, showResetModal]);

  const handleReset = () => {
    setShowResetModal(true);
  };

  const confirmReset = () => {
    setTitle(post?.title || "");
    setImage(post?.image || "");
    setContent(post?.content || "");
    setShowResetModal(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validate
    if (!title.trim() || !image.trim() || !content?.trim()) {
      setError("Vui lòng nhập đầy đủ thông tin!");
      setShowErrorModal(true);
      return;
    }
    if (
      allPosts.some(
        (p) =>
          p.title.trim().toLowerCase() === title.trim().toLowerCase() &&
          (!isEdit || p.id !== post?.id)
      )
    ) {
      setError("Tên bài viết đã tồn tại!");
      setShowErrorModal(true);
      return;
    }
    setLoading(true);
    if (isEdit && post) {
      // Gọi API cập nhật bài viết
      await fetch(`http://localhost:3000/list-post/${post.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, image, content }),
      });
    } else {
      // Gọi API thêm bài viết
      const newPost = {
        title,
        image,
        content,
        date: new Date().toLocaleDateString("vi-VN"),
        status: true,
      };
      await fetch("http://localhost:3000/list-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPost),
      });
    }
    setLoading(false);
    if (onSuccess) onSuccess();
  };

  return (
    <div
      style={{
        maxWidth: 700,
        margin: "24px auto",
        background: "#fff",
        borderRadius: 10,
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        padding: 32,
        border: "1px solid #eee",
        position: "relative",
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: "absolute",
          top: 18,
          right: 18,
          background: "none",
          border: "none",
          fontSize: 32,
          cursor: "pointer",
          color: "#222",
        }}
        aria-label="Đóng"
      >
        &times;
      </button>
      <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 28 }}>
        {isEdit ? "Cập nhật bài viết" : "Thêm mới bài viết"}
      </h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 18 }}>
          <label style={{ fontWeight: 600, display: "block", marginBottom: 6 }}>
            Tên bài viết
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: "100%",
              padding: 12,
              borderRadius: 6,
              border: "1px solid #ccc",
              fontSize: 16,
            }}
            placeholder=""
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ fontWeight: 600, display: "block", marginBottom: 6 }}>
            Hình ảnh
          </label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            style={{
              width: "100%",
              padding: 12,
              borderRadius: 6,
              border: "1px solid #ccc",
              fontSize: 16,
            }}
            placeholder=""
          />
        </div>
        <div style={{ marginBottom: 18 }}>
          <label style={{ fontWeight: 600, display: "block", marginBottom: 6 }}>
            Nội dung
          </label>
          <div data-color-mode="light">
            <MDEditor
              value={content}
              onChange={setContent}
              height={200}
              textareaProps={{ placeholder: "Nhập nội dung" }}
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 12,
            marginTop: 24,
          }}
        >
          <button
            type="button"
            onClick={handleReset}
            style={{
              background: "#fff",
              color: "#222",
              border: "1px solid #ccc",
              borderRadius: 6,
              padding: "10px 24px",
              fontWeight: 500,
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            Làm mới
          </button>
          <button
            type="submit"
            disabled={loading}
            style={{
              background: "#1677ff",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              padding: "10px 24px",
              fontWeight: 500,
              fontSize: 16,
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Đang lưu..." : "Xuất bản"}
          </button>
        </div>
      </form>
      {/* Modal xác nhận làm mới */}
      {showResetModal && (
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
              minWidth: 340,
              minHeight: 160,
              boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
              textAlign: "center",
              position: "relative",
              border: "1px solid #e0e0e0",
              padding: 32,
            }}
          >
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 18 }}>Xác nhận</h3>
            <div style={{ marginBottom: 24 }}>
              Bạn có chắc chắn muốn xóa hết giá trị trong form?
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
              <button
                style={{
                  padding: "8px 24px",
                  borderRadius: 6,
                  border: "1px solid #ccc",
                  background: "#fff",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
                onClick={() => setShowResetModal(false)}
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
                onClick={confirmReset}
              >
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal cảnh báo lỗi */}
      {showErrorModal && (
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
              minWidth: 340,
              minHeight: 140,
              boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
              textAlign: "center",
              position: "relative",
              border: "1px solid #e0e0e0",
              padding: 32,
            }}
          >
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 18, color: "#ff4d4f" }}>Cảnh báo</h3>
            <div style={{ marginBottom: 24, color: "#ff4d4f" }}>{error}</div>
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
              onClick={() => setShowErrorModal(false)}
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddOrEditPostForm;
