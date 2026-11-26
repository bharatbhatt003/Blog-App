"use client";
import React, { useEffect } from "react";
import styles from "./page.module.css";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Dashboard = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/dashboard/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className={styles.loadingContainer}>
        <p>Loading...</p>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return null;
  }

  return (
    <div className={styles.container}>
      <div className={styles.welcomeSection}>
        <h1 className={styles.title}>
          Welcome back, {session?.user?.name || "Author"}!
        </h1>
        <p className={styles.subtitle}>
          This is your central control dashboard. Manage your posts, compose new articles, and explore the community.
        </p>
      </div>

      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.icon}>📝</span>
            <h2>My Posts</h2>
          </div>
          <p>View, manage, and delete all the articles and blogs you have published.</p>
          <Link href="/posts" className={styles.cardBtn}>
            Manage My Posts →
          </Link>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.icon}>✍️</span>
            <h2>Write a Blog</h2>
          </div>
          <p>Compose and publish a brand new article with cover image and rich formatting.</p>
          <Link href="/blog/create" className={styles.cardBtn}>
            Compose New Blog →
          </Link>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.icon}>🌐</span>
            <h2>Explore Blogs</h2>
          </div>
          <p>Browse all stories and articles published by the community.</p>
          <Link href="/blog" className={styles.cardBtn}>
            View All Blogs →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
