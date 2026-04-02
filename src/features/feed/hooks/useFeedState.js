import { useState } from "react";

import { PARTNER, YOU } from "../../../features/insync/config";

const INITIAL_POSTS = [
  {
    id: "post1",
    author: "prt",
    imageUri: null,
    caption: "Morning coffee ☕ — ready for the week!",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    likes: ["you"],
  },
  {
    id: "post2",
    author: "you",
    imageUri: null,
    caption: "Just finished yoga 🧘 feeling good",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    likes: ["prt"],
  },
  {
    id: "post3",
    author: "prt",
    imageUri: null,
    caption: "Dinner looked amazing last night 🍝",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    likes: [],
  },
];

export function useFeedState() {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [showNewPost, setShowNewPost] = useState(false);

  function submitPost({ caption, imageUri }) {
    const newPost = {
      id: Date.now().toString(),
      author: "you",
      imageUri: imageUri || null,
      caption,
      timestamp: new Date().toISOString(),
      likes: [],
    };
    setPosts((current) => [newPost, ...current]);
    setShowNewPost(false);
  }

  function toggleLike(postId) {
    setPosts((current) =>
      current.map((post) => {
        if (post.id !== postId) return post;
        const alreadyLiked = post.likes.includes("you");
        return {
          ...post,
          likes: alreadyLiked ? post.likes.filter((l) => l !== "you") : [...post.likes, "you"],
        };
      })
    );
  }

  function authorConfig(author) {
    return author === "you" ? YOU : PARTNER;
  }

  function relativeTime(isoString) {
    const diff = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
    if (diff < 60) return "just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  }

  return {
    posts,
    showNewPost,
    openNewPost: () => setShowNewPost(true),
    closeNewPost: () => setShowNewPost(false),
    submitPost,
    toggleLike,
    authorConfig,
    relativeTime,
  };
}
