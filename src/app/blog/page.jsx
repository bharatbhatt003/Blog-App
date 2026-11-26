import React, { Suspense } from "react";
import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import connect from "../../utils/db";
import Post from "../../models/Post";
import { getSafeImageUrl } from "../../utils/image";

const PostList = async () => {
  await connection();

  try {
    await connect();
    const data = await Post.find().sort({ createdAt: -1 });

    if (!data || data.length === 0) {
      return <p style={{ color: "#999", padding: "40px 0" }}>No blog posts found yet.</p>;
    }

    return (
      <div className={styles.postsList}>
        {data.map((item) => (
          <Link
            href={`/blog/${item._id}`}
            className={styles.container}
            key={item._id.toString()}
          >
            <div className={styles.imageContainer}>
              <Image
                src={getSafeImageUrl(item.img || item.image)}
                alt={item.title || "Blog Image"}
                width={400}
                height={250}
                className={styles.image}
              />
            </div>
            <div className={styles.content}>
              <h1 className={styles.title}>{item.title}</h1>
              <p className={styles.desc}>{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    );
  } catch (err) {
    console.error("Error loading blog posts:", err);
    return <p style={{ color: "#ff5555" }}>Failed to load blog posts.</p>;
  }
};

const Blog = () => {
  return (
    <div className={styles.mainContainer}>
      <div className={styles.header}>
        <h1 className={styles.mainTitle}>Articles & Stories</h1>
        <Link href="/blog/create" className={styles.createBtn}>
          ✍️ Write a Blog
        </Link>
      </div>

      <Suspense fallback={<p style={{ color: "#888", padding: "40px 0" }}>Loading blogs...</p>}>
        <PostList />
      </Suspense>
    </div>
  );
};

export default Blog;
