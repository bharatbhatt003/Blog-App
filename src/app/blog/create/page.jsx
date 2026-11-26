"use client";
import React, { useState } from "react";
import styles from "./page.module.css";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const CreateBlog = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [img, setImg] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isValidImageUrl = (url) => {
    return (
      typeof url === "string" &&
      (url.startsWith("http://") ||
        url.startsWith("https://") ||
        url.startsWith("/"))
    );
  };

  if (status === "loading") {
    return (
      <div className={styles.loadingContainer}>
        <p>Loading...</p>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return (
      <div className={styles.unauthContainer}>
        <h1 className={styles.unauthTitle}>Create a Blog</h1>
        <p className={styles.unauthDesc}>
          You must be signed in to create and publish a blog post.
        </p>
        <Link href="/dashboard/login" className={styles.loginBtn}>
          Sign In to Continue
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          desc,
          img,
          content,
          username: session?.user?.name || session?.user?.email || "Anonymous",
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Failed to create post");
      }

      const data = await res.json();
      router.push(data?._id ? `/blog/${data._id}` : "/blog");
      router.refresh();
    } catch (err) {
      setError(err.message || "Something went wrong!");
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.heading}>Create New Blog</h1>
        <Link href="/blog" className={styles.backLink}>
          ← Back to Blogs
        </Link>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        {error && <p className={styles.errorMessage}>{error}</p>}

        <div className={styles.inputGroup}>
          <label className={styles.label}>Title</label>
          <input
            type="text"
            placeholder="Blog Title"
            className={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Short Description</label>
          <input
            type="text"
            placeholder="Brief summary shown on blog cards"
            className={styles.input}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Cover Image URL</label>
          <input
            type="text"
            placeholder="https://images.pexels.com/... or https://images.unsplash.com/..."
            className={styles.input}
            value={img}
            onChange={(e) => setImg(e.target.value)}
            required
          />
          {isValidImageUrl(img) && (
            <div className={styles.previewContainer}>
              <span className={styles.previewLabel}>Cover Preview:</span>
              <div className={styles.previewImageWrapper}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img}
                  alt="Preview"
                  className={styles.previewImage}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  onLoad={(e) => {
                    e.currentTarget.style.display = "block";
                  }}
                />
              </div>
            </div>
          )}
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>Content</label>
          <textarea
            placeholder="Write your article here..."
            className={styles.textArea}
            rows={10}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          ></textarea>
        </div>

        <button type="submit" className={styles.button} disabled={loading}>
          {loading ? "Publishing..." : "Publish Blog"}
        </button>
      </form>
    </div>
  );
};

export default CreateBlog;
