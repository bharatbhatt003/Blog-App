import React, { Suspense } from "react";
import styles from "./page.module.css";
import Button from "../../../components/Button/Button";
import Image from "next/image";
import { items } from "./data.js";
import { notFound } from "next/navigation";

// Generate static routes for all categories
export function generateStaticParams() {
  return Object.keys(items).map((category) => ({
    category,
  }));
}

// Get category data
const getData = (cat) => {
  const data = items[cat];

  if (data) {
    return data;
  }

  notFound();
};

// Category content
const CategoryContent = async ({ params }) => {
  const { category } = await params;
  const data = getData(category);

  return (
    <div className={styles.container}>
      <h1 className={styles.catTitle}>{category}</h1>

      {data.map((item) => (
        <div className={styles.item} key={item.id}>
          <div className={styles.content}>
            <h1 className={styles.title}>{item.title}</h1>

            <p className={styles.desc}>{item.desc}</p>

            <Button text="See More" url="#" />
          </div>

          <div className={styles.imgContainer}>
            <Image
              className={styles.img}
              fill
              src={item.image}
              alt={item.title}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

// Main category page
const Category = ({ params }) => {
  return (
    <Suspense fallback={<div>Loading category...</div>}>
      <CategoryContent params={params} />
    </Suspense>
  );
};

export default Category;