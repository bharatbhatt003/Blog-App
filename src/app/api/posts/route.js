import { NextResponse } from "next/server";
import connect from "../../../utils/db";
import Post from "../../../models/Post";

export const GET = async (request) => {
  const url = new URL(request.url);
  const username = url.searchParams.get("username");

  try {
    await connect();
    const posts = await Post.find(username ? { username } : {});

    return new NextResponse(JSON.stringify(posts), { status: 200 });
  } catch (err) {
    console.error("API /posts GET Error:", err);
    return new NextResponse("Database Error", { status: 500 });
  }
};

export const POST = async (request) => {
  const body = await request.json();
  const newPost = new Post(body);

  try {
    await connect();
    const savedPost = await newPost.save();

    return NextResponse.json(savedPost, { status: 201 });
  } catch (err) {
    console.error("API /posts POST Error:", err);
    return new NextResponse("Database Error", { status: 500 });
  }
};
