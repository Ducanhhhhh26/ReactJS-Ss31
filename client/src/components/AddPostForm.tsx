import React, { useState } from "react";
import MDEditor from "@uiw/react-md-editor";

const AddPostForm = ({ onClose }: { onClose?: () => void }) => {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState<string | undefined>("");

  const handleReset = () => {
    setTitle("");
    setImage("");
    setContent("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Xử lý submit ở đây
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
        Thêm mới bài viết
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
            required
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
            style={{
              background: "#1677ff",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              padding: "10px 24px",
              fontWeight: 500,
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            Xuất bản
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddPostForm;
