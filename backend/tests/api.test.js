// Needs a running MongoDB. Uses, then drops, the "wa_apitest" database.
import test from "node:test";
import assert from "node:assert/strict";

const origin = "http://localhost:5173";
Object.assign(process.env, { MONGODB_URI: "mongodb://127.0.0.1:27017/wa_apitest", CLIENT_ORIGIN: origin, JWT_SECRET: "t".repeat(40), CLOUDINARY_URL: "cloudinary://k:s@demo" });
const { default: app } = await import("../src/app.js");
const { default: mongoose } = await import("mongoose");
const { default: bcrypt } = await import("bcrypt");
const { v2: cloudinary } = await import("cloudinary");
const { Admin } = await import("../src/models/people.js");

test("API", async (t) => {
  await mongoose.connect(process.env.MONGODB_URI);
  await mongoose.connection.dropDatabase();
  await Admin.init();
  await (await import("../src/models/content.js")).Post.init();
  await Admin.create({ name: "Tester", email: "a@example.com", password: await bcrypt.hash("correct-password-1", 12) });
  const server = app.listen(0);
  const base = `http://localhost:${server.address().port}/api/v1`;
  let cookie = "";
  const call = async (method, path, body, headers = {}) => {
    const form = body instanceof FormData;
    const res = await fetch(base + path, { method, headers: { origin, cookie, ...(!form && { "content-type": "application/json" }), ...headers }, body: form ? body : typeof body === "string" ? body : JSON.stringify(body) });
    return { status: res.status, body: await res.json(), res };
  };
  const is = async (status, ...args) => {
    const r = await call(...args);
    assert.equal(r.status, status, `${args[0]} ${args[1]}: ${JSON.stringify(r.body)}`);
    return r.body;
  };
  const person = { name: "Test User", email: "u@example.com", phone: "+91 98000 00000" };
  const blog = { title: "T", slug: "t", excerpt: "e", content: "c", category: "SEO", tags: ["a"] };

  await t.test("access control", async () => {
    await is(401, "GET", "/admin/blogs");
    await is(401, "POST", "/admin/blogs", blog);
    await is(401, "GET", "/admin/contact-enquiries");
    await is(401, "POST", "/auth/login", { email: "a@example.com", password: "wrong" });
    await is(400, "POST", "/auth/login", { email: { $ne: null }, password: "x" });
    await is(403, "POST", "/auth/login", {}, { origin: "https://evil.example" });
    const r = await call("POST", "/auth/login", { email: "a@example.com", password: "correct-password-1" });
    const set = r.res.headers.get("set-cookie");
    assert.match(set, /HttpOnly/);
    assert.equal(r.body.data.password, undefined);
    cookie = set.split(";")[0];
    await is(200, "GET", "/auth/me");
  });

  await t.test("blogs", async () => {
    const { data } = await is(201, "POST", "/admin/blogs", blog);
    assert.equal(data.author, "Tester");
    await is(409, "POST", "/admin/blogs", blog);
    await is(400, "POST", "/admin/blogs", { ...blog, slug: "Bad Slug" });
    await is(404, "GET", "/posts/t");
    await is(200, "PATCH", `/admin/blogs/${data._id}/status`, { status: "published" });
    const pub = await is(200, "GET", "/posts/t");
    assert.equal(pub.data._id, undefined);
    assert.equal((await is(200, "GET", "/posts?q=T&tag=a&category=SEO")).total, 1);
    await is(200, "PATCH", `/admin/blogs/${data._id}`, { title: "New" });
    assert.equal((await is(200, "GET", `/admin/blogs/${data._id}`)).data.title, "New");
    assert.equal((await is(200, "GET", "/admin/blogs?status=published&q=New")).total, 1);
    await is(200, "PATCH", `/admin/blogs/${data._id}/status`, { status: "draft" });
    await is(404, "GET", "/posts/t");
    await is(200, "DELETE", `/admin/blogs/${data._id}`);
    await is(404, "GET", `/admin/blogs/${data._id}`);
    await is(400, "GET", "/admin/blogs/nope");
    await is(201, "POST", "/admin/blogs", { ...blog, slug: "long-hindi", content: "क".repeat(60000) });
  });

  await t.test("upload (Cloudinary stubbed)", async () => {
    cloudinary.uploader.upload_stream = (o, done) => ({ end: () => done(null, { secure_url: "https://x/y.png", public_id: "y" }) });
    const file = (bytes) => { const f = new FormData(); f.append("image", new Blob([new Uint8Array(bytes)]), "a.png"); return f; };
    await is(201, "POST", "/admin/uploads", file([137, 80, 78, 71, 13, 10, 26, 10]));
    await is(400, "POST", "/admin/uploads", file([1, 2, 3]));
    await is(400, "POST", "/admin/uploads", file(6 * 1024 * 1024));
  });

  await t.test("enquiries", async () => {
    for (const [path, extra] of [["contact-enquiries", { country: "India", service: "seo", message: "<b>Please</b> help us grow" }], ["service-enquiries", { service: "ppc", description: "We need ad campaigns" }]]) {
      await is(201, "POST", `/${path}`, { ...person, ...extra });
      await is(400, "POST", `/${path}`, { ...person, ...extra, status: "closed" });
      const { data } = await is(200, "GET", `/admin/${path}`);
      assert.equal(data[0].status, "new");
      assert.doesNotMatch(JSON.stringify(data), /<b>/);
      await is(200, "PATCH", `/admin/${path}/${data[0]._id}/status`, { status: "converted" });
      await is(200, "DELETE", `/admin/${path}/${data[0]._id}`);
    }
    await is(400, "POST", "/contact-enquiries", "{bad");
  });

  await t.test("editor role, logout, rate limits", async () => {
    await Admin.updateOne({}, { role: "editor" });
    await is(403, "GET", "/admin/contact-enquiries");
    await is(200, "POST", "/auth/logout");
    await is(401, "GET", "/auth/me");
    const hit = async (path) => { let s; for (let i = 0; i < 7; i++) s = (await call("POST", path, {})).status; return s; };
    assert.equal(await hit("/auth/login"), 429);
    assert.equal(await hit("/service-enquiries"), 429);
  });

  server.close();
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});
