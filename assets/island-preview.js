(function () {
  "use strict";

  const request = window.fetch.bind(window);
  const imageMessage = "云端生图暂未开通。可浏览预设示例，也可以导入已有的二创图。";
  const modelMessage = "暂时连不上 Tripo。你可以稍后重试，或直接导入本地模型。";
  const local = location.hostname === "127.0.0.1";
  const hosted = location.origin === "https://d-yihao.github.io";
  const publicAPI = "https://6b095cf59a638f9d16a929e9--zaowu-island-api.netlify.app/api/tripo/";
  const browserKey = "zaowu-tripo-session-v1";
  let session = "";
  let pending = null;
  if (hosted) {
    try { session = localStorage.getItem(browserKey) || ""; } catch {}
  }
  const islandTopics = [
    {
      id: "island-showcase",
      title: "首批岛民报到！你想把谁做成桌面搭子？",
      category: "showcase",
      body: "奶蛙、橘星巡航员和信号小机灵都带着各自的灵感登岛了。去二创广场看看这批角色，你最想把谁摆在桌上？"
    },
    {
      id: "island-print",
      title: "3D 工坊小贴士：转一圈，看看背面",
      category: "printing",
      body: "可以在 3D 工坊打开自己的模型，从正面、背面和侧面检查轮廓。如果你准备打印，记得再检查底部支撑和零件连接。"
    }
  ].map((topic) => ({
    ...topic,
    excerpt: topic.body,
    author: { nickname: "枣岛助手", avatarPreset: "ultra" },
    isBot: true,
    createdAt: "2026-11-27T10:00:00+08:00",
    replyCount: 0,
    demoReplyCount: 0,
    likes: 0,
    liked: false
  }));

  function json(data, status = 200) {
    return Promise.resolve(new Response(JSON.stringify(data), {
      status,
      headers: { "Content-Type": "application/json; charset=utf-8" }
    }));
  }

  async function tripoRequest(path, body, csrf) {
    if (!local && !hosted) {
      if (path === "config") return { ready: false, csrf: "" };
      throw new Error(modelMessage);
    }
    const endpoint = (local ? "/zaowu-island/api/tripo/" : publicAPI) + path;
    const headers = body === undefined ? {} : { "Content-Type": "application/json" };
    if (local ? body !== undefined : session) headers["x-island-csrf"] = local ? csrf : session;
    const response = await request(endpoint, {
      method: body === undefined ? "GET" : "POST",
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      credentials: local ? "same-origin" : "omit"
    });
    if (path === "config" && response.status === 404) return { ready: false, csrf: "" };
    const result = await response.json();
    if (!response.ok) {
      const error = new Error(result.error || "Tripo 服务请求未完成。");
      error.code = result.code;
      throw error;
    }
    if (hosted && path === "config" && result.ready) {
      session = result.csrf;
      try { localStorage.setItem(browserKey, session); } catch {}
    }
    return result;
  }

  async function startModel(image, csrf) {
    if (local) {
      const uploaded = await tripoRequest("upload", { image }, csrf);
      const created = await tripoRequest("create", { uploadId: uploaded.uploadId }, csrf);
      return { ...created, hash: uploaded.hash };
    }
    if (!pending || pending.image !== image || Date.now() - pending.time > 10 * 60 * 1000) {
      pending = { image, requestId: crypto.randomUUID(), time: Date.now() };
    }
    try {
      const result = await tripoRequest("create", { image, requestId: pending.requestId }, csrf);
      pending = null;
      return result;
    } catch (error) {
      if (error.code === "SESSION_EXPIRED" || error.code === "DAILY_LIMIT" || error.code === "TRIAL_LIMIT") pending = null;
      throw error;
    }
  }

  function bindModelDownload(element, url, name) {
    element.onclick = hosted && url.startsWith(publicAPI) ? async event => {
      event.preventDefault();
      if (element.dataset.downloading) return;
      element.dataset.downloading = "true";
      try {
        const response = await window.fetch(url);
        if (!response.ok) throw new Error("下载暂未完成");
        const blobUrl = URL.createObjectURL(await response.blob());
        const download = document.createElement("a");
        download.href = blobUrl;
        download.download = name + ".glb";
        download.click();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
      } catch {
        document.dispatchEvent(new CustomEvent("island:download-error"));
      } finally {
        delete element.dataset.downloading;
      }
    } : null;
  }

  window.IslandPreview = Object.freeze({ imageMessage, modelMessage, tripoRequest, startModel, bindModelDownload });
  window.fetch = function (input, options) {
    const url = new URL(input instanceof Request ? input.url : input, location.href);
    if (hosted && url.href.startsWith(publicAPI + "model?")) {
      const headers = new Headers(options?.headers);
      headers.set("x-island-csrf", session);
      return request(input, { ...options, headers, credentials: "omit" });
    }
    const isIslandAPI = url.origin === location.origin && /^\/api\/(auth|community|lux3d)\//.test(url.pathname);
    if (!isIslandAPI) return request(input, options);
    const method = (options?.method || (input instanceof Request ? input.method : "GET")).toUpperCase();
    if (method !== "GET") return json({ error: "这个公开体验版暂未启用云端提交。" }, 503);

    switch (url.pathname) {
      case "/api/auth/config":
        return json({ account: null, csrf: "", methods: {} });
      case "/api/community/config":
        return json({ member: null, csrf: "" });
      case "/api/lux3d/config":
        return json({ ready: false, imageReady: false, csrf: "", personalOnly: false });
      case "/api/community/gallery":
      case "/api/community/store":
      case "/api/community/mine":
        return json({ items: [] });
      case "/api/community/forum": {
        const category = url.searchParams.get("category");
        const search = (url.searchParams.get("q") || "").trim().toLowerCase();
        const items = url.searchParams.has("mine") ? [] : islandTopics.filter((topic) =>
          (!category || category === "all" || topic.category === category) &&
          (topic.title + topic.body).toLowerCase().includes(search));
        return json({ items });
      }
      case "/api/community/thread": {
        const thread = islandTopics.find((item) => item.id === url.searchParams.get("id"));
        return thread ? json({ thread, replies: [], demoReplies: [] }) : json({ error: "找不到这条讨论。" }, 404);
      }
      default:
        return json({ error: "此功能暂未接入云端服务。" }, 503);
    }
  };
})();
