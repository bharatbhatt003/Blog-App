"use client";
import React, { useEffect } from "react";
import styles from "./page.module.css";
import useSWR from "swr";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getSafeImageUrl } from "../../utils/image";

const MyPosts = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  const fetcher = (...args) => fetch(...args).then((res) => res.json());

  const username = session?.user?.name || session?.user?.email;

  const { data, mutate, error, isLoading } = useSWR(
    username ? `/api/posts?username=${username}` : null,
    fetcher
  );

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/dashboard/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className={styles.loadingContainer}>
        <p>Loading your posts...</p>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return null;
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this post?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        mutate();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>My Posts</h1>
          <p className={styles.subtitle}>Manage and view all your published articles</p>
        </div>
        <Link href="/blog/create" className={styles.createBtn}>
          ✍️ Write New Post
        </Link>
      </div>

      {isLoading ? (
        <p className={styles.loading}>Loading posts...</p>
      ) : data?.length === 0 ? (
        <div className={styles.emptyState}>
          <p>You haven't published any posts yet.</p>
          <Link href="/blog/create" className={styles.emptyBtn}>
            Create your first post
          </Link>
        </div>
      ) : (
        <div className={styles.postsList}>
          {data?.map((post) => (
            <div className={styles.postCard} key={post._id}>
              <div className={styles.imgContainer}>
                <Image
                  src={getSafeImageUrl(post.img)}
                  alt={post.title || ""}
                  fill
                  className={styles.img}
                  sizes="(max-width: 768px) 100vw, 180px"
                />
              </div>
              <div className={styles.postDetails}>
                <Link href={`/blog/${post._id}`} className={styles.postTitle}>
                  {post.title}
                </Link>
                <p className={styles.postDesc}>{post.desc}</p>
                <span className={styles.postDate}>
                  Published on {new Date(post.createdAt || Date.now()).toLocaleDateString()}
                </span>
              </div>
              <div className={styles.actions}>
                <Link href={`/blog/${post._id}`} className={styles.viewBtn}>
                  View
                </Link>
                <button
                  className={styles.deleteBtn}
                  onClick={() => handleDelete(post._id)}
                  title="Delete post"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyPosts;
