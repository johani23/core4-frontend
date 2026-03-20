import React, { useEffect, useState } from "react";
import { api } from "../../api/client.ts";

export default function FeedPage() {
  const [feed, setFeed] = useState([]);
  const [category, setCategory] = useState("fitness");
  const [content, setContent] = useState("I need a low-sugar protein snack option.");
  const [commitTag, setCommitTag] = useState("Protein Bar 20g low sugar");
  const [price, setPrice] = useState(185);

  async function load() {
    const r = await api(`/social/feed?category=${encodeURIComponent(category)}`);
    setFeed(r);
  }

  useEffect(() => { load(); }, [category]);

  async function post() {
    await api("/social/posts", { method:"POST", body: JSON.stringify({ category, content }) });
    setContent("");
    load();
  }

  async function toggleLike(id) {
    await api(`/social/like/${id}`, { method:"POST" });
    load();
  }

  async function commit() {
    await api("/social/commit", { method:"POST", body: JSON.stringify({
      category,
      solution_tag: commitTag,
      price_point: Number(price),
      is_deposit: false
    })});
    alert("Committed (hard signal) ✅");
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  }

  return (
    <div style={{ padding: 20, maxWidth: 900 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <h2>Feed (Incubation Layer)</h2>
        <button onClick={logout}>Logout</button>
      </div>

      <div style={{ display:"flex", gap: 10, marginBottom: 12 }}>
        <select value={category} onChange={(e)=>setCategory(e.target.value)}>
          <option value="fitness">fitness</option>
          <option value="gadgets">gadgets</option>
          <option value="food">food</option>
        </select>
        <button onClick={()=>window.location.href="/login"}>Switch account</button>
      </div>

      <div style={{ border:"1px solid #ddd", padding:12, borderRadius:8, marginBottom:12 }}>
        <h4>Create Post</h4>
        <textarea value={content} onChange={(e)=>setContent(e.target.value)} style={{ width:"100%", height:80 }} />
        <button onClick={post} style={{ marginTop: 8 }}>Post</button>
      </div>

      <div style={{ border:"1px solid #ddd", padding:12, borderRadius:8, marginBottom:12 }}>
        <h4>Hard Commitment (to push ρ, Cc)</h4>
        <input value={commitTag} onChange={(e)=>setCommitTag(e.target.value)} style={{ width:"100%", marginBottom:8 }} />
        <input value={price} onChange={(e)=>setPrice(e.target.value)} style={{ width:"100%", marginBottom:8 }} />
        <button onClick={commit}>Commit</button>
      </div>

      <h3>Latest Posts</h3>
      {feed.map(p => (
        <div key={p.id} style={{ border:"1px solid #eee", padding:12, borderRadius:8, marginBottom:10 }}>
          <div style={{ fontSize:12, opacity:0.8 }}>#{p.category} • Post {p.id} • Author {p.author_id} • {new Date(p.created_at).toLocaleString()}</div>
          <div style={{ marginTop:6, whiteSpace:"pre-wrap" }}>{p.content}</div>
          <div style={{ marginTop:8 }}>
            <button onClick={()=>toggleLike(p.id)}>Like / Unlike</button>
            <span style={{ marginLeft: 10 }}>Likes: {p.likes}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
