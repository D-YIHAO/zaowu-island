(function () {
  "use strict";

  const request = window.fetch.bind(window);
  const imageMessage = "云端生图暂未开通。可浏览预设示例，也可以导入已有的二创图。";
  const modelMessage = "暂时连不上 Aholo。你可以稍后重试，或直接导入本地模型。";
  const local = location.hostname === "127.0.0.1";
  const hosted = location.origin === "https://d-yihao.github.io";
  const publicAPI = "https://zaowu-island-api.netlify.app/api/lux3d/";
  const modelAPI = local ? location.origin + "/api/lux3d/" : publicAPI;
  const browserKey = "zaowu-lux3d-session-v1";
  let session = "";
  let pending = null;
  if (hosted || local) {
    try { session = sessionStorage.getItem(browserKey) || ""; } catch {}
  }
  const islandTopics = [
    {
      id: "island-showcase",
      title: "首批岛民报到！你想把谁做成桌面搭子？",
      category: "showcase",
      body: "蜘蛛蛙、绿衣浣熊和绿衣大佬结伴来了，原版奶蛙也带着两套新战衣登场。去二创广场看看，你最想把谁摆在桌上？"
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
    author: { nickname: "枣岛助手", avatarPreset: "raccoon-frog" },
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

  async function luxRequest(path, body) {
    if (!local && !hosted) {
      if (path === "config") return { ready: false, csrf: "" };
      throw new Error(modelMessage);
    }
    const endpoint = modelAPI + path;
    const initialSession = session;
    const headers = body === undefined ? {} : { "Content-Type": "application/json" };
    if (initialSession) headers["x-island-csrf"] = initialSession;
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
      const error = new Error(result.error || "Aholo 服务请求未完成。");
      error.code = result.code;
      throw error;
    }
    if (path === "config" && session !== initialSession && session !== result.csrf) {
      return luxRequest("config");
    }
    if (result.csrf) {
      session = result.csrf;
      try { sessionStorage.setItem(browserKey, session); } catch {}
    }
    if (path === "connect" || path === "disconnect") pending = null;
    return result;
  }

  async function startModel(image) {
    if (!pending || pending.image !== image || Date.now() - pending.time > 10 * 60 * 1000) {
      pending = { image, requestId: crypto.randomUUID(), time: Date.now() };
    }
    try {
      pending.upload ||= await luxRequest("upload", { image });
      const result = await luxRequest("create", { uploadId: pending.upload.uploadId, requestId: pending.requestId });
      pending = null;
      return result;
    } catch (error) {
      if (["SESSION_EXPIRED", "KEY_INVALID", "UPLOAD_EXPIRED", "INSUFFICIENT_CREDITS"].includes(error.code)) pending = null;
      throw error;
    }
  }

  async function fusionDownload(asset) {
    const response = await request(modelAPI + "image-result?asset=" + encodeURIComponent(asset), {
      headers: { "x-island-csrf": session },
      credentials: "omit",
      cache: "no-store"
    });
    if (!response.ok) throw new Error("图片已经画好，点继续即可重试载入。");
    return response.blob();
  }

  function bindModelDownload(element, url, name) {
    element.onclick = url.startsWith(modelAPI) ? async event => {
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

  window.IslandPreview = Object.freeze({ imageMessage, modelMessage, luxRequest, startModel, bindModelDownload, fusionDownload });
  window.fetch = function (input, options) {
    const url = new URL(input instanceof Request ? input.url : input, location.href);
    if ((hosted || local) && url.href.startsWith(modelAPI + "model?")) {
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
