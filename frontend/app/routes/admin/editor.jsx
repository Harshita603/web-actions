import { useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { Markdown as TiptapMarkdown } from "@tiptap/markdown";
import Markdown from "react-markdown";
import { api } from "../../services/api";
import Button from "../../components/ui/Button";
import { errorText, Pending, useLoad } from "./shared";

export default function EditorRoute() {
  const { id } = useParams();
  return id ? <Existing id={id} /> : <BlogForm blog={{}} />;
}

function Existing({ id }) {
  const s = useLoad(`/admin/blogs/${id}`);
  return s.body ? <BlogForm key={id} blog={s.body.data} /> : <Pending {...s} />;
}

const fields = [["title", "Title", 160], ["slug", "URL slug", 160], ["category", "Category", 60], ["tags", "Tags (comma separated)", 400], ["author", "Author", 80], ["excerpt", "Short description", 300], ["seoTitle", "SEO title", 70], ["metaDescription", "Meta description", 170]];
const slugify = (v) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function BlogForm({ blog }) {
  const [form, setForm] = useState({ ...Object.fromEntries(fields.map(([k]) => [k, blog[k] || ""])), tags: (blog.tags || []).join(", ") });
  const [cover, setCover] = useState(blog.coverImage?.url ? blog.coverImage : { url: "", alt: "" });
  const [preview, setPreview] = useState(null);
  const [busy, setBusy] = useState(false);
  const { notify } = useOutletContext();
  const navigate = useNavigate();
  const [status, setStatus] = useState(blog.status);
  const editor = useEditor({
    extensions: [StarterKit.configure({ underline: false, strike: false, heading: { levels: [2, 3] }, link: { openOnClick: false } }), Image, TiptapMarkdown],
    content: blog.content || "", contentType: "markdown", immediatelyRender: false, shouldRerenderOnTransaction: true,
    editorProps: { attributes: { class: "article", role: "textbox", "aria-label": "Article content", "aria-multiline": "true" } },
  });

  const upload = async (event, done) => {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    const body = new FormData();
    body.append("image", file);
    setBusy(true);
    try {
      done((await api.post("/admin/uploads", body, { timeout: 60000 })).data.data);
    } catch (e) {
      notify(errorText(e), true);
    }
    setBusy(false);
  };

  const save = async (next) => {
    const content = editor.getMarkdown().trim();
    const payload = { ...form, content, status: next, tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean), coverImage: cover.url ? { url: cover.url, alt: cover.alt || "", publicId: cover.publicId } : null };
    if (!payload.author) delete payload.author;
    setBusy(true);
    try {
      const id = blog._id;
      const { data } = id ? await api.patch(`/admin/blogs/${id}`, payload) : await api.post("/admin/blogs", payload);
      notify(next === "published" ? "Published" : "Saved as draft");
      setStatus(next);
      if (!blog._id) navigate(`/admin/blogs/${data.data._id}`, { replace: true });
    } catch (e) {
      notify(errorText(e), true);
    }
    setBusy(false);
  };

  if (!editor) return null;
  const run = () => editor.chain().focus();
  const ask = (label, apply) => { const url = window.prompt(label)?.trim(); if (url) apply(url); };
  const tools = [
    ["Paragraph", () => run().setParagraph().run()], ["H2", () => run().toggleHeading({ level: 2 }).run()], ["H3", () => run().toggleHeading({ level: 3 }).run()],
    ["Bold", () => run().toggleBold().run()], ["Italic", () => run().toggleItalic().run()], ["Quote", () => run().toggleBlockquote().run()],
    ["Bullets", () => run().toggleBulletList().run()], ["Numbered", () => run().toggleOrderedList().run()],
    ["Link", () => ask("Link address (select text first)", (href) => run().setLink({ href }).run())], ["Unlink", () => run().unsetLink().run()],
    ["Image URL", () => ask("Image address (https://…)", (src) => run().setImage({ src, alt: window.prompt("Describe the image") || "" }).run())],
  ];
  const file = (label, done) => <label className="block text-sm font-semibold">{label}<input className="input" type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={(e) => upload(e, done)} /></label>;

  return (
    <div className="max-w-4xl space-y-4">
      <h1 className="text-3xl font-extrabold">{blog._id ? "Edit blog" : "New blog"}</h1>
      {fields.map(([k, label, max]) => (
        <label key={k} className="block text-sm font-semibold">{label}
          <input className="input font-normal" name={k} maxLength={max} value={form[k]} onChange={(e) => {
            const value = e.target.value;
            const auto = k === "title" && !blog._id && form.slug === slugify(form.title);
            setForm({ ...form, [k]: value, ...(auto && { slug: slugify(value) }) });
          }} />
        </label>
      ))}
      <fieldset className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
        <legend className="font-bold">Featured image</legend>
        {file("Upload", (img) => setCover({ ...cover, ...img }))}
        <label className="block text-sm">Or image address<input className="input" value={cover.url} onChange={(e) => setCover({ url: e.target.value, alt: cover.alt })} /></label>
        <label className="block text-sm">Image alt text<input className="input" maxLength="160" value={cover.alt || ""} onChange={(e) => setCover({ ...cover, alt: e.target.value })} /></label>
        {cover.url && <><img src={cover.url} alt={cover.alt} className="max-h-56 rounded-lg" /><button type="button" className="text-red-700 underline" onClick={() => setCover({ url: "", alt: "" })}>Remove image</button></>}
      </fieldset>
      <div className="rounded-xl border border-slate-200 bg-white">
        <div role="toolbar" aria-label="Formatting" className="flex flex-wrap gap-1 border-b border-slate-200 p-2">
          {tools.map(([label, action]) => <button key={label} type="button" onClick={action} className="rounded border border-slate-200 px-2 py-1 text-sm hover:bg-slate-100">{label}</button>)}
        </div>
        <div className="p-4"><EditorContent editor={editor} /></div>
      </div>
      {file("Upload an image into the article (add the cursor where it should go)", (img) => run().setImage({ src: img.url, alt: window.prompt("Describe the image") || "" }).run())}
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={() => setPreview(preview === null ? editor.getMarkdown() : null)}>{preview === null ? "Preview" : "Close preview"}</Button>
        <Button variant="secondary" disabled={busy} onClick={() => save("draft")}>{status === "published" ? "Unpublish to draft" : "Save draft"}</Button>
        <Button disabled={busy} onClick={() => save("published")}>{status === "published" ? "Update" : "Publish"}</Button>
      </div>
      {preview !== null && (
        <article aria-label="Preview" className="rounded-xl border border-cyan bg-white p-6">
          <h2 className="mb-4 text-3xl font-extrabold">{form.title}</h2>
          {cover.url && <img src={cover.url} alt={cover.alt} className="mb-6 rounded-lg" />}
          <div className="article"><Markdown components={{ h1: "h2" }}>{preview}</Markdown></div>
        </article>
      )}
    </div>
  );
}
