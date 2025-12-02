import React, { useEffect, useState } from "react";
import API from "../services/api";
import { motion } from "framer-motion";
import { MessageCircle, Heart, Send } from "lucide-react";

export default function Forum() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ content: "" });
  const [commentText, setCommentText] = useState({});
  const [likedPosts, setLikedPosts] = useState(new Set());

  // Load Posts
  const fetchPosts = async () => {
    try {
      const res = await API.get("/forum/posts");
      setPosts(res.data);
    } catch (err) {
      console.error("❌ Error fetching posts:", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Create Post
  const createPost = async () => {
    if (!newPost.content.trim()) return alert("Please write something!");

    try {
      await API.post("/forum/posts", {
        title: "Discussion",
        content: newPost.content,
      });

      setNewPost({ content: "" });
      fetchPosts();
    } catch (err) {
      console.error("❌ Error creating post:", err);
    }
  };

  // Comment
  const addComment = async (postId) => {
    if (!commentText[postId]?.trim()) return;

    try {
      await API.post(`/forum/comments/${postId}`, {
        content: commentText[postId],
      });

      setCommentText({ ...commentText, [postId]: "" });
      fetchPosts();
    } catch (err) {
      console.error("❌ Error adding comment:", err);
    }
  };

  // Like
  const likePost = async (postId) => {
    if (likedPosts.has(postId)) return;

    try {
      await API.post(`/forum/like/${postId}`);
      const updated = new Set(likedPosts);
      updated.add(postId);
      setLikedPosts(updated);
      fetchPosts();
    } catch (err) {
      console.error("❌ Error liking post:", err);
    }
  };

  return (
    <div
      className="
        min-h-screen 
        px-4 md:px-6 py-10 
        bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
    >
      <div className="max-w-3xl mx-auto">

        {/* 🟢 SECTION HEADER */}
        <h1 className="text-4xl font-black mb-8 flex items-center gap-3 bg-gradient-to-r from-yellow-300 to-yellow-400 bg-clip-text text-transparent">
          <span className="text-yellow-300 text-3xl">💬</span> Latest Discussions
        </h1>

        {/* 🟢 Create New Post */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative group bg-gradient-to-br from-slate-800 to-slate-900 shadow-xl rounded-3xl p-8 mb-10 border border-slate-700/50 overflow-hidden hover:border-slate-600 transition-all duration-300"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-700/10 to-slate-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="relative z-10">
            <h2 className="text-slate-200 font-semibold mb-3 text-lg">
              What's on your mind?
            </h2>

            <textarea
              className="w-full border border-slate-600 p-3 rounded-xl bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
              placeholder="Share your thoughts..."
              rows={3}
              value={newPost.content}
              onChange={(e) =>
                setNewPost({ ...newPost, content: e.target.value })
              }
            />

            <button
              onClick={createPost}
              className="mt-4 w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:shadow-lg hover:shadow-indigo-500/40 text-white py-3 rounded-xl font-semibold transition duration-300 uppercase tracking-wide"
            >
              Post to Community
            </button>
          </div>
        </motion.div>

        {/* 🟢 Posts List */}
        {posts.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative group bg-gradient-to-br from-slate-800 to-slate-900 shadow-xl rounded-3xl p-8 mb-6 border border-slate-700/50 overflow-hidden hover:border-slate-600 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-700/10 to-slate-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative z-10">
              {/* USER */}
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 text-slate-900 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  {p.user.username.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-yellow-300 text-lg">{p.user.username}</p>
                  <p className="text-xs text-slate-400">
                    {new Date(p.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* CONTENT */}
              <p className="text-slate-200 leading-relaxed mb-4">{p.content}</p>

              {/* ACTIONS */}
              <div className="flex items-center gap-6 text-slate-300 text-sm mb-4">

                <button
                  onClick={() => likePost(p.id)}
                  className="flex items-center gap-1 hover:text-yellow-400 transition duration-300"
                >
                  <Heart
                    size={18}
                    className={`${
                      likedPosts.has(p.id) ? "text-red-500 fill-red-500" : ""
                    }`}
                  />
                  {p.likesCount} Likes
                </button>

                <div className="flex items-center gap-1">
                  <MessageCircle size={18} />
                  {p.comments.length} Comments
                </div>
              </div>

              {/* COMMENT INPUT */}
              <div className="flex items-center gap-2 mb-4">
                <input
                  className="flex-1 border border-slate-600 p-2 rounded-xl bg-slate-700 text-white placeholder-slate-400 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
                  placeholder="Write a comment..."
                  value={commentText[p.id] || ""}
                  onChange={(e) =>
                    setCommentText({ ...commentText, [p.id]: e.target.value })
                  }
                />

                <button
                  onClick={() => addComment(p.id)}
                  className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:shadow-lg hover:shadow-yellow-400/40 text-gray-900 p-2 rounded-xl font-semibold transition duration-300"
                >
                  <Send size={18} />
                </button>
              </div>

              {/* COMMENTS */}
              {p.comments.length > 0 && (
                <div className="mt-4 space-y-3 border-t border-slate-700/50 pt-4">
                  {p.comments.map((c) => (
                    <div
                      key={c.id}
                      className="bg-slate-700/30 border border-slate-600/50 p-3 rounded-xl shadow-sm hover:bg-slate-700/50 transition"
                    >
                      <p className="text-slate-200 text-sm">{c.content}</p>
                      <p className="text-xs text-slate-400">— {c.user.username}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
