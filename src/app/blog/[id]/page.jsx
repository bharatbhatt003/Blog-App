import React, { Suspense } from "react";
import styles from "./page.module.css";
import Image from "next/image";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import connect from "../../../utils/db";
import Post from "../../../models/Post";

async function getData(id) {
  await connection();
  try {
    await connect();
    const post = await Post.findById(id);
    if (!post) {
      notFound();
    }
    return post;
  } catch (err) {
    notFound();
  }
}

// Generate metadata
export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = await getData(id);

  return {
    title: post?.title || "Blog Post",
    description: post?.desc || "",
  };
}

// Blog content
const BlogContent = async ({ params }) => {
  const { id } = await params;
  const data = await getData(id);

  const imageUrl =
    data.img ||
    data.image ||
    "https://images.pexels.com/photos/3130810/pexels-photo-3130810.jpeg";

  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <div className={styles.info}>
          <h1 className={styles.title}>{data.title}</h1>
          <p className={styles.desc}>{data.desc}</p>
          <div className={styles.author}>
            <Image
              src={imageUrl}
              alt="Author"
              width={40}
              height={40}
              className={styles.avatar}
            />
            <span className={styles.username}>{data.username}</span>
          </div>
        </div>
        <div className={styles.imageContainer}>
          <Image
            src={imageUrl}
            alt={data.title}
            fill
            className={styles.image}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
      <div className={styles.content}>
        <p className={styles.text}>{data.content}</p>
      </div>
    </div>
  );
};

// Main page
const BlogPost = ({ params }) => {
  return (
    <Suspense fallback={<div>Loading blog post...</div>}>
      <BlogContent params={params} />
    </Suspense>
  );
};

export default BlogPost;
