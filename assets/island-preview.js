(function () {
  "use strict";

  const request = window.fetch.bind(window);
  const imageMessage = "云端生图暂未开通。可浏览预设示例，也可以导入已有的二创图。";
  const modelMessage = "公开版的 Tripo 服务尚未开通。你可以直接导入本地模型并预览。";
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
    // A Pages deployment serves static files. The owner runs the authenticated server on loopback.
    if (location.hostname !== "127.0.0.1") {
      if (path === "config") return { ready: false, csrf: "" };
      throw new Error(modelMessage);
    }
    const response = await request("/zaowu-island/api/tripo/" + path, {
      method: body === undefined ? "GET" : "POST",
      headers: body === undefined ? {} : { "Content-Type": "application/json", "x-island-csrf": csrf },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store"
    });
    if (path === "config" && response.status === 404) return { ready: false, csrf: "" };
    const result = await response.json();
    if (!response.ok) {
      const error = new Error(result.error || "Tripo 服务请求未完成。");
      error.code = result.code;
      throw error;
    }
    return result;
  }

  window.IslandPreview = Object.freeze({ imageMessage, modelMessage, tripoRequest });
  window.fetch = function (input, options) {
    const url = new URL(input instanceof Request ? input.url : input, location.href);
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
