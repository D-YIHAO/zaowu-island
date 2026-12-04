window.__NAIWA_MODEL_MODULE_DATA__ = "/zaowu-island/assets/model-viewer-8f615f7a78efb72a.mjs";
const CHARACTERS = [{"id":"spider-frog","name":"蜘蛛蛙","type":"蛛网","theme":"绿衣小队","bg":"#e8efcb","label":"蛛网出动","desc":"红面罩一戴，小小绿衣也要去巡逻。","detail":"亮绿连体衣、圆眼帽和红色蛛网面罩。","short":"蜘蛛蛙","image":"/zaowu-island/assets/cast/spider-frog.webp","model":"/zaowu-island/assets/cast/spider-frog.glb"},{"id":"raccoon-frog","name":"绿衣浣熊","type":"浣熊","theme":"绿衣小队","bg":"#ecf0d3","label":"笑脸上线","desc":"帽子里探出一张毛茸茸的笑脸。","detail":"浣熊的毛绒面部搭配圆滚滚的亮绿蛙衣。","short":"绿衣浣熊","image":"/zaowu-island/assets/cast/raccoon-frog.webp","model":"/zaowu-island/assets/cast/raccoon-frog.glb"},{"id":"titan-frog","name":"绿衣大佬","type":"大佬","theme":"绿衣小队","bg":"#e9e8d8","label":"气势满格","desc":"紫脸再严肃，也藏不住这对大圆眼。","detail":"紫色脸部、厚实下颌和亮绿色圆眼蛙帽。","short":"绿衣大佬","image":"/zaowu-island/assets/cast/titan-frog.webp","model":"/zaowu-island/assets/cast/titan-frog.glb"},{"id":"yellow-frog","name":"原版奶蛙","type":"原版","theme":"奶蛙系列","bg":"#ffefbe","label":"原版登场","desc":"一颗圆肚皮，两只大绿眼。岛上的熟面孔回到 C 位。","detail":"原版黄色奶蛙，保留圆肚皮和俏皮的绿色眼睛。","short":"原版奶蛙","image":"/zaowu-island/assets/cast/yellow-frog.webp","model":"/zaowu-island/assets/cast/yellow-frog.glb"},{"id":"red-frog","name":"红衣奶蛙","type":"红衣","theme":"奶蛙系列","bg":"#fbe0ce","label":"热血出阵","desc":"红战衣一穿就摆好出拳姿势。","detail":"红色战衣、金色护腕和半蹲出拳的姿势。旋转预览为根据参考图制作的展示模型。","short":"红衣奶蛙","image":"/zaowu-island/assets/cast/red-frog.webp?v=zaowu-island-9","model":"/zaowu-island/assets/cast/red-frog.glb"},{"id":"tree-frog","name":"圣诞树奶蛙","type":"圣诞","theme":"节日特别款","bg":"#e8ecd3","label":"节日快乐","desc":"顶着星星，举起两个耶，把节日穿在身上。","detail":"奶蛙穿上分层圣诞树斗篷，配金星、蝴蝶结和双手比耶。","short":"圣诞树奶蛙","image":"/zaowu-island/assets/cast/tree-frog.webp","model":"/zaowu-island/assets/cast/tree-frog.glb"}], STORE_KEY = "zaowu_island_creations_v1";
let saved = [], selected = CHARACTERS[0], customUpload = null, fusionImage = null, fusionKind = "none", fusionBusy = false, modelBusy = false, generatedModel = null, mix = 70, vibe = "软萌英雄", gear = "标志性装备", printSize = 12, currentFilter = "all", modelUrl = null, toastTimer, frogSoundURL = null, frogSoundFileType = "audio", modelSource = "none", frogSoundPlayer = null;
const LAUGH_DURATION = 1700;
function playFrogSound() {
  if (frogSoundURL) try {
    if (frogSoundPlayer || (frogSoundPlayer = document.createElement(frogSoundFileType === "video" ? "video" : "audio"), frogSoundPlayer.preload = "auto", frogSoundPlayer.playsInline = true, frogSoundPlayer.setAttribute("aria-hidden", "true"), frogSoundPlayer.style.display = "none", document.body.appendChild(frogSoundPlayer)), frogSoundFileType === "video" != (frogSoundPlayer.tagName === "VIDEO")) return frogSoundPlayer.remove(), frogSoundPlayer = null, playFrogSound();
    frogSoundPlayer.src = frogSoundURL, frogSoundPlayer.pause(), frogSoundPlayer.currentTime = 0, frogSoundPlayer.volume = 0.83, frogSoundPlayer.play().catch(() => toast("音频未能播放，请检查格式"));
  } catch (err) {
    console.warn("Audio playback:", err);
  }
}
function frogClickEffect(btn) {
  if (btn.dataset.stageCharacter === "base") {
    window.NaiwaOriginalVideo?.playWithSound();
    return;
  }
  const name = btn.dataset.stageCharacter === "base" ? "原版奶蛙" : "英雄奶蛙";
  btn.classList.remove("toy-croak", "toy-laugh"), btn.offsetWidth, btn.classList.add("toy-laugh"), setTimeout(() => btn.classList.remove("toy-laugh"), LAUGH_DURATION);
}
function setupFrogSound() {
  const picker = $("#frogSoundUpload");
  if (!picker) return;
  frogSoundURL = "/zaowu-island/assets/media-ef985cd0025f92e0.wav", frogSoundFileType = "audio";
  const label = picker.closest("label");
  label && (label.firstChild.textContent = "♫ 导入奶蛙叫声"), picker.addEventListener("change", () => {
    const file = picker.files?.[0];
    if (file) {
      if (!(/^(audio|video)\//.test(file.type) || /\.(mp3|wav|ogg|m4a|mp4|webm)$/i.test(file.name))) {
        toast("请选择音频或MP4/WebM视频文件");
        return;
      }
      if (file.size > 18 * 1024 * 1024) {
        toast("请使用18MB以下的音视频片段");
        return;
      }
      frogSoundURL?.startsWith("blob:") && URL.revokeObjectURL(frogSoundURL), frogSoundURL = URL.createObjectURL(file), frogSoundFileType = file.type.startsWith("video/") || /\.(mp4|webm)$/i.test(file.name) ? "video" : "audio", frogSoundPlayer && (frogSoundPlayer.pause(), frogSoundPlayer.remove(), frogSoundPlayer = null), label && (label.firstChild.textContent = "♫ 已接入你的叫声"), toast("原声设置成功！点击首页奶蛙播放 ♫");
    }
  });
}
const $ = (sel) => document.querySelector(sel), $$ = (sel) => Array.from(document.querySelectorAll(sel));
function safeText(str) {
  return String(str || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
function readSaved() {
  try {
    let x = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
    return Array.isArray(x) ? x.slice(0, 150) : [];
  } catch {
    return [];
  }
}
function writeSaved() {
  try {
    return localStorage.setItem(STORE_KEY, JSON.stringify(saved)), true;
  } catch {
    return false;
  }
}
function toast(msg) {
  let el = $("#toast");
  el.textContent = msg, el.classList.add("show"), clearTimeout(toastTimer), toastTimer = setTimeout(() => el.classList.remove("show"), 3100);
}
function openModal(html) {
  const content = $("#dialogContent");
  content.innerHTML = html, $("#dialogBackdrop").hidden = false, content.scrollTop = 0, document.body.style.overflow = "hidden", $("#dialogClose").focus({ preventScroll: true });
}
function closeModal() {
  $("#dialogBackdrop").hidden = true, document.body.style.overflow = "";
}
function routeName() {
  let v = (location.hash || "#/home").slice(2).split("/")[0];
  return ["home", "create", "collection", "print", "about", "community", "explore", "collaborate", "shop", "profile", "topic"].includes(v) ? v : "home";
}
function navigate() {
  location.hash === "#/assets" && history.replaceState(history.state, "", "#/profile");
  const route = routeName();
  $$(".nav-link, [data-footer-route]").forEach(link => {
    const active = (link.dataset.route || link.dataset.footerRoute) === route;
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  $$(".page").forEach((el) => el.classList.toggle("is-active", el.id === "page-" + route)), $$(".nav-link").forEach((el) => el.classList.toggle("active", el.dataset.route === route)), $("#hamburger").setAttribute("aria-expanded", "false"), $(".nav-menu").classList.remove("open"), window.scrollTo({ top: 0, behavior: "instant" }), route === "collection" && renderCollection(), route === "create" && updatePreview(), document.title = `${{ home: "枣物岛", create: "枣物改枣所", collection: "我的枣物收藏馆", print: "3D 工坊", about: "关于枣物岛", community: "枣友会共创基地", explore: "二创广场", collaborate: "校园合作定制", shop: "实物商店", profile: "我的枣物间", topic: "枣友会讨论" }[route]} · ZAOWU ISLAND`;
}
function charById(id) {
  return CHARACTERS.find((c) => c.id === id);
}
function cardHTML(c) {
  return `<article class="character-card" tabindex="0" role="button" data-character="${c.id}" aria-label="查看${safeText(c.short)}详情"><div class="character-img" style="--card-bg:${c.bg}"><img decoding="async"  src="${c.image}" alt="${safeText(c.short)}" loading="lazy"><span class="char-sticker">✳ ${safeText(c.label)}</span></div><div class="character-body"><h3>${safeText(c.name)}</h3><p>${safeText(c.short)} · ${safeText(c.theme)}</p><div class="character-bottom"><span>首发限定 NO.0${CHARACTERS.indexOf(c) + 1}</span><span class="round-more">↗</span></div></div></article>`;
}
function renderFeatured() {
  const order = window.featuredOrder || CHARACTERS;
  $("#featuredGrid").innerHTML = order.map(cardHTML).join(""), $$("#featuredGrid [data-character]").forEach((el) => {
    let show = () => openCharacterModal(charById(el.dataset.character));
    el.addEventListener("click", show), el.addEventListener("keydown", (e) => {
      e.key === "Enter" && show();
    });
  });
}
function openCharacterModal(c) {
  if (!c) return;
  openModal('<span class="dialog-tag">岛上枣物 · ' + safeText(c.theme) + '</span><h2 id="dialogTitle">' + safeText(c.name) + '</h2><div class="island-model-preview" id="islandCastModel"><img decoding="async" src="' + c.image + '" alt="' + safeText(c.name) + '"><p role="status">正在加载 3D 模型…</p><button type="button" class="btn btn-soft" aria-label="重置模型视角" hidden>↻ 重置视角</button></div><p>' + safeText(c.detail) + '</p><div class="dialog-actions"><button class="btn btn-hot" id="modalCreate">用这个角色接着枣 ↗</button><button class="btn btn-outline" id="modalSave">♡ 加入收藏</button></div>');
  $("#modalCreate").onclick = () => { selectCharacter(c.id); closeModal(); location.hash = "#/create"; };
  if (c.id === "gold-frog") $("#modalCreate").remove();
  $("#modalSave").onclick = () => { savePreset(c); closeModal(); };
  const viewer = $("#islandCastModel");
  import("/zaowu-island/assets/island-cast-viewer.mjs?v=zaowu-island-9")
    .then(({ mountCastModel }) => {
      if (viewer.isConnected && !$("#dialogBackdrop").hidden) return mountCastModel(viewer, c.model);
    })
    .catch(() => {
      if (viewer.isConnected) viewer.querySelector("[role=status]").textContent = "3D 暂时无法显示，可以查看角色图。";
    });
}


function selectCharacter(id) {
  islandPickedSubject = Boolean(id && charById(id)), selected = charById(id) || CHARACTERS[0], islandInspiration = null, $("#islandPrompt").value = "", customUpload = null, fusionImage = null, fusionKind = "none", $(".file-upload").classList.remove("selected"), $("#referenceUpload").value = "", $("#generatedImageUpload").value = "", $("#customName").value = "", $("#customName").placeholder = selected.name, updatePreview();
}
function invalidateFusion() {
  updatePreview();
}
function showFusionResult(src, kind) {
  fusionImage = src, fusionKind = kind, updatePreview();
}

async function toDataURI(blob) {
  return await new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result), r.onerror = () => reject(new Error("图片无法读取")), r.readAsDataURL(blob);
  });
}

let islandPickedSubject = false;
let islandInspiration = null;
let islandReferenceBusy = false;
let islandPendingImage = null;
const islandFusionKey = "zaowu-fusion-task-v1";
const islandSample = {
  subject: "/zaowu-island/assets/sleepy-cat.webp",
  style: "/zaowu-island/assets/signal-robot.webp",
  result: "/zaowu-island/assets/orbit-cat.webp"
};

function islandSubject() {
  return customUpload?.data || (islandPickedSubject ? selected.image : null);
}

function islandReferencePreview(element, src) {
  element.hidden = !src;
  if (src && element.getAttribute("src") !== src) element.src = src;
  if (!src) element.removeAttribute("src");
}

function updatePreview() {
  const src = islandSubject();
  const style = islandInspiration?.data;
  const result = fusionImage;
  const hasResult = Boolean(result);
  islandReferencePreview($("#fusionSourceImage"), src);
  islandReferencePreview($("#islandStylePreview"), style);
  islandReferencePreview($("#creatorPreviewImage"), result);
  $("#islandSourceEmpty").hidden = Boolean(src);
  $("#islandStyleFigure").hidden = !style;
  $("#islandSourcePair").classList.toggle("has-style", Boolean(style));
  $("#sourceBadge").textContent = style ? "主体 A + 灵感 B" : "主体 A";
  $("#sourceBadge").hidden = !src;
  $("#sourceCaption").textContent = !src ? "照片、插画、原创 IP 都能开枣。" : style ? "主体 A ＋ 样式灵感 B" : "已备好主体，可以加张灵感图或写下想法。";
  $("#fusionEmpty").hidden = hasResult || fusionBusy;
  $("#fusionLoading").hidden = !fusionBusy;
  $("#fusionResultWrap").classList.toggle("is-empty", !hasResult);
  $("#creatorPreviewImage").hidden = !hasResult || fusionBusy;
  $("#resultBadge").hidden = !hasResult || fusionBusy;
  $("#resultBadge").textContent = fusionKind === "demo" ? "流程示例" : fusionKind === "imported" ? "已导入" : "二创完成";
  $("#previewCaption").textContent = fusionKind === "demo" ? "示例结果 · 太空猫玩偶" : hasResult ? "可以下载、收藏，或带它去做 3D。" : "结果会留在这里，方便和原素材对照。";
  $("#previewName").textContent = $("#customName").value.trim() || (customUpload ? "我的二创角色" : islandPickedSubject ? selected.name : "我的二创角色");
  $("#previewDesc").textContent = fusionKind === "demo" ? "把小橘猫的脸和机器人的头盔融合成一只太空猫。试试换成你自己的图。" : hasResult ? "这个枣型满意了？带它去 3D 工坊看看背面。" : "告诉我们要保留什么、想加入什么，新样子更贴近你的脑洞。";
  $("#mixValue").textContent = mix + "%";
}

function useLuffyExample() {
  if (fusionBusy || islandReferenceBusy || uxUploadBusy) return;
  selectCharacter(null);
  customUpload = { name: "小橘猫 · 示例", data: islandSample.subject };
  islandInspiration = { name: "机器人 · 示例", data: islandSample.style };
  $("#islandPrompt").value = "保留橘猫的脸和耳朵，加入机器人的头盔和太空服。";
  $("#customName").value = "太空猫";
  showFusionResult(islandSample.result, "demo");
}

function fusionDimensions() {
  return ($("#fusionDimensions")?.value || "1024x1536").split("x").map(Number);
}

function fusionPendingJob() {
  try {
    const job = JSON.parse(sessionStorage.getItem(islandFusionKey) || "null");
    if (job?.owner !== assetOwner()) return null;
    if (job?.taskid && Date.now() - job.createdAt < 12 * 60 * 60 * 1000) return job;
    sessionStorage.removeItem(islandFusionKey);
  } catch {}
  return null;
}

function fusionRemember(job) {
  try {
    if (job) sessionStorage.setItem(islandFusionKey, JSON.stringify(job));
    else sessionStorage.removeItem(islandFusionKey);
  } catch {}
}

async function fusionReferences(subject, style) {
  const images = await Promise.all([subject, style].filter(Boolean).map(async src => {
    const image = new Image();
    image.src = src;
    await image.decode();
    return image;
  }));
  const width = images.length === 2 ? 1280 : 960;
  const height = 880;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  const column = width / images.length;
  context.fillStyle = "#fff";
  context.fillRect(0, 0, width, height);
  images.forEach((image, index) => {
    const scale = Math.min((column - 32) / image.naturalWidth, (height - 76) / image.naturalHeight, 2);
    const w = image.naturalWidth * scale;
    const h = image.naturalHeight * scale;
    context.fillStyle = "#412826";
    context.font = "bold 24px sans-serif";
    context.textAlign = "center";
    context.fillText(index === 0 ? "A · MAIN CHARACTER" : "B · STYLE INSPIRATION", column * (index + 0.5), 34);
    context.drawImage(image, column * index + (column - w) / 2, 52 + (height - 64 - h) / 2, w, h);
  });
  return canvas.toDataURL("image/jpeg", 0.86);
}

function islandFusionPrompt(hasStyle) {
  const instructions = $("#islandPrompt").value.trim();
  return [
    "请设计一位新的潮玩角色。以参考板 A 的主体为基础，保留它可辨识的轮廓与关键特征。",
    hasStyle ? "从参考板 B 提取服饰、配色、材质或配件，融合进 A，做成同一个角色。" : "按下面的创作设定为 A 设计新的造型。",
    "融合度 " + mix + "%，气质：" + vibe + "，装备：" + gear + "。",
    instructions ? "创作要求：" + instructions : "",
    "只生成一张完整的单角色全身图，背景干净、四周留白、无文字、无分栏、无裁切，适合后续 3D 建模。"
  ].filter(Boolean).join("\n");
}

function islandImageProgress(title, detail) {
  $("#fusionLoading b").textContent = title;
  $("#fusionLoading small").textContent = detail;
  $("#fusionStatus").textContent = title;
}

async function generateFusion() {
  if (fusionBusy || uxUploadBusy || islandReferenceBusy) return;
  let job = fusionPendingJob();
  const subject = islandSubject();
  if (!subject && !job) return;
  let failure = "";
  fusionBusy = true;
  $("#fusionHelper").dataset.error = "false";
  islandImageProgress("正在准备开枣", "连接 Aholo，确认创作素材。");
  updatePreview();
  if (!$("#fusionResultWrap").checkVisibility?.() || $("#fusionResultWrap").getBoundingClientRect().bottom < 96) {
    $("#fusionResultWrap").scrollIntoView({ block: "center" });
  }
  try {
    const connection = await luxRefreshConfig();
    if (!connection.csrf || !connection.imageSupported) throw Error("暂时连不上生图服务，请稍后继续。");
    if (!connection.ready) {
      await luxOpenConnection();
      throw Error("连接 Aholo 后，点「生成二创图」开始绘制。");
    }
    if (!job) {
      const style = islandInspiration?.data;
      const prompt = islandFusionPrompt(Boolean(style));
      if (islandPendingImage?.subject !== subject || islandPendingImage?.style !== style || islandPendingImage?.prompt !== prompt) {
        islandPendingImage = { subject, style, prompt, requestId: crypto.randomUUID(), upload: null };
      }
      const submission = islandPendingImage;
      islandImageProgress("正在递交灵感", "图片会在本机合成一张参考板，再上传。");
      submission.upload ||= await luxAPI("upload", { image: await fusionReferences(subject, style) });
      const created = await luxAPI("create-image", {
        uploadId: submission.upload.uploadId, requestId: submission.requestId, prompt
      });
      job = {
        taskid: created.taskid, archiveId: submission.requestId, createdAt: Date.now(),
        name: $("#customName").value.trim() || "我的二创角色", owner: assetOwner()
      };
      fusionRemember(job);
      islandPendingImage = null;
    }
    const started = Date.now();
    let failures = 0;
    while (true) {
      let result;
      try {
        result = await luxAPI("image-status?taskid=" + encodeURIComponent(job.taskid));
        failures = 0;
      } catch (error) {
        if (["SESSION_EXPIRED", "KEY_INVALID", "KEY_REQUIRED"].includes(error.code) || ++failures >= 3) throw error;
        islandImageProgress("正在恢复查询", "这次任务已提交，不会重新生成。");
        await new Promise(resolve => setTimeout(resolve, 2500));
        continue;
      }
      if (result.status === 3) {
        islandImageProgress("作品出炉啦", "正在把二创图装进预览。");
        const image = await toDataURI(await IslandPreview.fusionDownload(result.asset));
        if (job.owner !== assetOwner()) break;
        fusionRemember(null);
        fusionBusy = false;
        $("#customName").value = job.name;
        showFusionResult(image, "ai");
        if (job.owner === assetOwner()) {
          await assetSaveImage(image, job, job.owner).catch(() => {
            if (job.owner === assetOwner()) toast("作品暂时存不进枣物间，请先下载这张二创图。");
          });
        }
        break;
      }
      if ([4, 6].includes(result.status)) {
        fusionRemember(null);
        throw Error("这次没出图。调整参考素材后可以再试。");
      }
      if (Date.now() - started > 10 * 60 * 1000) throw Error("任务还在跑，稍后点「继续查看二创图」即可。");
      islandImageProgress(result.status === 0 ? "已排队，等轮到这张图" : "二创正在成形",
        result.status === 0 ? "Aholo 已收到任务，排到后会自动开始。" : "出图后会自动显示，等它上岛就好。");
      await new Promise(resolve => setTimeout(resolve, 10000));
    }
  } catch (error) {
    if (error.code === "UPLOAD_EXPIRED" && islandPendingImage) islandPendingImage.upload = null;
    if (["KEY_INVALID", "INSUFFICIENT_CREDITS", "KEY_REQUIRED"].includes(error.code)) islandPendingImage = null;
    failure = error.message || "这一张还没画成，请稍后再试。";
  } finally {
    fusionBusy = false;
    updatePreview();
    if (failure) {
      $("#fusionHelper").dataset.error = "true";
      $("#fusionHelper").textContent = failure;
      $("#fusionStatus").textContent = fusionPendingJob() ? "任务已保留" : "可继续重试";
    }
  }
}

function islandSyncCreator() {
  if (!uxReady) return;
  const subject = islandSubject();
  const busy = fusionBusy;
  const pending = fusionPendingJob();
  const locked = busy || Boolean(pending);
  const result = Boolean(fusionImage);
  const hasStyle = Boolean(islandInspiration);
  const helper = $("#fusionHelper");
  $("#referenceChoose").disabled = locked || uxUploadBusy;
  $("#referenceChoose").textContent = uxUploadBusy ? "正在读取图片…" : subject ? "更换角色图" : "选一张角色图";
  $("#referenceDropzone").setAttribute("aria-busy", String(uxUploadBusy));
  $("#referenceDropzone").classList.toggle("selected", Boolean(subject));
  $("#referenceUploadSummary").hidden = !customUpload;
  $("#referenceNext").hidden = true;
  $("#removeReference").disabled = locked || uxUploadBusy;
  if (customUpload) {
    $("#referenceUploadThumb").src = customUpload.data;
    $("#referenceUploadName").textContent = customUpload.name;
  }
  $("#islandStyleName").textContent = islandInspiration?.name || "配色、服装、第二个角色都可以。";
  $("#islandStyleRemove").hidden = !hasStyle;
  for (const el of $$("#page-create input,#page-create select,#page-create textarea,#page-create .select-chip,#useLuffyExample,#randomName,#referencePaste,#islandStyleChoose,#islandStyleRemove")) {
    if (el.id !== "generatedImageUpload") el.disabled = locked || islandReferenceBusy;
  }
  $("#generatedImageUpload").disabled = busy;
  $("#generateFusion").setAttribute("aria-busy", String(busy));
  $("#fusionResultWrap").setAttribute("aria-busy", String(busy));
  $("#generateFusion").disabled = busy || uxUploadBusy || islandReferenceBusy || !subject && !pending;
  $("#generateFusion").textContent = busy ? "正在开枣…" : pending ? "继续查看二创图" : fusionKind === "ai" ? "再枣一张二创图" : "✦ 生成二创图";
  for (const el of [$("#saveCreation"), $("#downloadFusion"), $("#generate3D"), $("#njWantPhysical"), $("#page-create [data-nj-action=submit]")].filter(Boolean)) {
    el.disabled = !result || busy || el.id === "generate3D" && modelBusy;
  }
  $("#generate3D").textContent = "⬡ 带去 3D 工坊";
  const steps = $$(".fusion-flow .flow-step");
  const active = result && !busy ? 2 : (subject || pending || busy ? 1 : 0);
  steps.forEach((el, i) => {
    el.classList.toggle("current", i === active);
    if (i === active) el.setAttribute("aria-current", "step");
    else el.removeAttribute("aria-current");
  });
  if (busy) {
    if (!uxGenerationStarted) {
      uxGenerationStarted = Date.now();
      uxGenerationTimer = setInterval(uxWaitTime, 1000);
    }
    uxWaitTime();
  } else {
    clearInterval(uxGenerationTimer);
    uxGenerationTimer = 0;
    uxGenerationStarted = 0;
    $("#uxGenerationTime").hidden = true;
    $("#fusionStatus").textContent = pending ? "可接着查看任务" : fusionKind === "demo" ? "正在看流程示例" : result ? "二创图已就绪" : subject ? "素材已就绪" : "等你放入第一张图";
    if (helper.dataset.error !== "true") helper.textContent = fusionKind === "demo"
      ? "此处是预制示例。点「生成二创图」才会提交一张新图。"
      : pending ? "已提交的任务可以继续查看。"
      : subject ? "点击生成才使用你的 Aholo 额度。"
      : "先添加角色图。灵感图和创作要求可以任选其一，也可以一起用。";
  }
  uxSyncModel();
}

function islandSetupCreator() {
  const input = $("#islandStyleUpload");
  $("#islandStyleChoose").onclick = () => input.click();
  input.onchange = async () => {
    const file = input.files?.[0];
    if (!file || fusionBusy || fusionPendingJob()) return;
    const status = $("#islandStyleStatus");
    status.textContent = "正在读取灵感图…";
    islandReferenceBusy = true;
    islandSyncCreator();
    try {
      if (!/^image\/(png|jpeg|webp)$/i.test(file.type) || file.size > 12 * 1024 * 1024) {
        throw Error("请选择 12MB 以内的 JPG、PNG 或 WebP。");
      }
      islandInspiration = { name: file.name.slice(0, 100), data: await optimizeUpload(file) };
      fusionImage = null;
      fusionKind = "none";
      status.textContent = "灵感图已备好。";
    } catch (error) {
      status.textContent = error.message || "这张灵感图读不出来。";
    } finally {
      islandReferenceBusy = false;
      input.value = "";
      updatePreview();
    }
  };
  $("#islandStyleRemove").onclick = () => {
    islandInspiration = null;
    fusionImage = null;
    fusionKind = "none";
    $("#islandStyleStatus").textContent = "";
    updatePreview();
  };
  $("#generate3D").onclick = () => {
    if (!fusionImage || fusionBusy) return;
    wsMode = "current";
    wsNameEdited = false;
    location.hash = "#/print";
    wsSync();
  };
  updatePreview();
}

async function compressImageData(src, maxSize = 1050, quality = 0.83) {
  const image = new Image();
  image.src = src, await image.decode().catch(() => {
    throw Error("无法读取这张图片，请换一张 JPG、PNG 或 WEBP。");
  });
  const ratio = Math.min(1, maxSize / image.naturalWidth, maxSize / image.naturalHeight), canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio)), canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
  const context = canvas.getContext("2d");
  if (!context) throw Error("当前浏览器无法处理图片，请尝试换一个浏览器。");
  return context.fillStyle = "#fff9ef", context.fillRect(0, 0, canvas.width, canvas.height), context.drawImage(image, 0, 0, canvas.width, canvas.height), canvas.toDataURL("image/jpeg", quality);
}
function downloadFusion() {
  const src = fusionImage;
  if (!src) {
    toast("先生成融合图片吧～");
    return;
  }
  const a = document.createElement("a");
  a.href = src, a.download = "ZAOWU-" + Date.now() + (src.startsWith("data:image/jpeg") ? ".jpg" : src.startsWith("data:image/webp") || src.includes(".webp") ? ".webp" : ".png"), document.body.appendChild(a), a.click(), a.remove(), toast("融合图片已准备下载！");
}
function setupChips(id, callback) {
  $$(`#${id} .select-chip`).forEach((btn) => btn.addEventListener("click", () => {
    $$(`#${id} .select-chip`).forEach((b) => b.classList.remove("selected")), btn.classList.add("selected"), callback(btn.dataset.value), updatePreview();
  }));
}
function randomName() {
  const a = ["闪电", "元气", "奶油", "霹雳", "月亮", "宇宙", "柠檬", "迷你", "超能", "布丁", "暴走"], b = ["巡游员", "小枣侠", "小骑士", "纸飞机", "软萌怪", "枣物师", "糯米团"], pick = a[Math.floor(Math.random() * a.length)] + b[Math.floor(Math.random() * b.length)];
  $("#customName").value = pick, updatePreview(), toast(`好耶！新名字：${pick}`);
}
function makeSaved(c) {
  let image = fusionImage || (customUpload ? customUpload?.data : c?.image), kind = fusionKind === "ai" ? "fusion" : fusionKind === "demo" ? "demo" : fusionKind === "imported" ? "imported" : customUpload ? "draft" : "preset-saved";
  return { id: "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), characterId: c?.id || "custom", name: ($("#customName").value || c?.name || "我的角色").trim().slice(0, 22), image, sourceImage: islandSubject() || "", sourceName: customUpload?.name || c?.short || "我的灵感", status: kind === "fusion" ? "实时AI融合图" : kind === "demo" ? "AI融合示例·非实时" : kind === "imported" ? "已导入融合图" : kind === "draft" ? "参考草案·未融合" : "首发概念图·已收藏", mix, vibe, gear, created: Date.now(), kind };
}
function saveItem(item) {
  saved.unshift(item), saved.length > 60 && (saved = saved.slice(0, 60));
  const persisted = writeSaved();
  updateCounts(), toast(persisted ? "已收进你的枣物收藏馆！♡" : "已收藏到当前页面；此浏览器限制永久存储，请勿刷新。");
}
function savePreset(c) {
  if (!c) return;
  if (saved.find((x) => x.characterId === c.id && x.kind === "preset-saved")) {
    toast("这个角色已经住进你的收藏馆啦～");
    return;
  }
  saveItem({ id: "s" + Date.now(), characterId: c.id, name: c.name, image: c.image, sourceName: c.short, status: "预设示例·已收藏", mix: 70, vibe: "软萌英雄", gear: "标志性装备", created: Date.now(), kind: "preset-saved" });
}
function updateCounts() {
  $("#navCount").textContent = saved.length, $("#collectionNumber").textContent = saved.length;
}
function renderCollection() {
  const preset = CHARACTERS.map((c) => ({ id: "p" + c.id, characterId: c.id, name: c.name, image: c.image, sourceName: c.short, status: "首发灵感", kind: "preset", desc: c.desc })), data = currentFilter === "saved" ? saved : currentFilter === "preset" ? preset : [...saved, ...preset];
  $("#collectionGrid").innerHTML = data.length ? data.map((item) => {
    const id = safeText(item.id);
    return `<article class="collection-card ${item.kind === "draft" ? "custom-draft" : ""}"><div class="collection-image" data-detail="${id}" role="button" tabindex="0"><img decoding="async"  src="${item.image || "/zaowu-island/assets/image-1af72016eee340d0.webp"}" alt="${safeText(item.name)}" loading="lazy"><span class="status-chip">${safeText(item.status)}</span></div><div class="collection-info"><h3>${safeText(item.name)}</h3><p>${safeText(item.sourceName)} · ${item.kind === "draft" ? "尚未AI融合" : item.kind === "fusion" ? "实时AI已融合" : item.kind === "demo" ? "演示融合结果" : "可爱指数 MAX"}</p><div class="collection-controls"><button type="button" class="mini-btn" data-detail="${id}">查看角色 ↗</button>${item.kind !== "preset" ? `<button type="button" class="mini-btn danger" data-delete="${id}">移除 ×</button>` : `<button type="button" class="mini-btn" data-save-preset="${item.characterId}">♡ 收藏</button>`}</div></div></article>`;
  }).join("") : '<div class="empty-state"><span>♡</span><h3>这里还空空的呢！</h3><p>去改枣所枣个喜欢的角色，再给它留个位置。</p><a href="#/create" class="btn btn-hot">去枣个角色 ↗</a></div>', $$("#collectionGrid [data-detail]").forEach((el) => {
    let fn = () => detail(el.dataset.detail, data);
    el.addEventListener("click", fn), el.addEventListener("keydown", (e) => {
      e.key === "Enter" && el.tabIndex >= 0 && fn();
    });
  }), $$("#collectionGrid [data-delete]").forEach((el) => el.addEventListener("click", () => deleteSaved(el.dataset.delete))), $$("#collectionGrid [data-save-preset]").forEach((el) => el.addEventListener("click", () => savePreset(charById(el.dataset.savePreset))));
}
function detail(id, data) {
  const item = data.find((x) => x.id === id);
  if (!item) return;
  const c = charById(item.characterId);
  openModal(`<span class="dialog-tag">♡ ${safeText(item.status)}</span><img decoding="async" loading="lazy"  class="dialog-art" src="${item.image || "/zaowu-island/assets/image-1af72016eee340d0.webp"}" alt="${safeText(item.name)}"><h2>${safeText(item.name)}</h2><p>${safeText(c?.detail || (item.kind === "draft" ? "你上传的参考图作为草案保存；只有完成图像融合后，才会出现新的奶蛙结果。" : "枣物岛首发角色"))}</p><p><strong>灵感来源：</strong>${safeText(item.sourceName)}<br><strong>角色状态：</strong>${safeText(item.status)}${item.mix ? `<br><strong>角色设定：</strong>样式融合度 ${item.mix}% · ${safeText(item.vibe)} · ${safeText(item.gear)}` : ""}</p><div class="dialog-actions"><button class="btn btn-hot" id="modalGoCreator">继续魔改 ↗</button>${item.kind === "preset" ? '<button class="btn btn-outline" id="modalAdd">♡ 收入收藏馆</button>' : ""}</div>`), $("#modalGoCreator").addEventListener("click", () => {
    c && selectCharacter(c.id), closeModal(), location.hash = "#/create";
  }), item.kind === "preset" && $("#modalAdd").addEventListener("click", () => {
    savePreset(c), closeModal();
  });
}
function deleteSaved(id) {
  const item = saved.find((x) => x.id === id);
  item && (openModal(`<span class="dialog-tag">✳ 确认操作</span><h2>真的要送走这只奶蛙吗？</h2><p>「${safeText(item.name)}」会从当前浏览器的收藏馆中移除。这个操作无法撤销。</p><div class="dialog-actions"><button type="button" class="btn btn-outline" id="cancelDelete">再留一会儿</button><button type="button" class="btn btn-hot" id="confirmDelete">确定移除</button></div>`), $("#cancelDelete").onclick = closeModal, $("#confirmDelete").onclick = () => {
    saved = saved.filter((x) => x.id !== id), writeSaved(), updateCounts(), renderCollection(), closeModal(), toast("已从收藏馆移除");
  });
}
async function optimizeUpload(file) {
  if (file.size > 12 * 1024 * 1024) throw Error("图片请小于12MB");
  const url = URL.createObjectURL(file);
  try {
    return await compressImageData(url, 900, 0.76);
  } finally {
    URL.revokeObjectURL(url);
  }
}
function openTechModal() {
  luxOpenConnection(false);
}
function updateModelState(title, detail2, busy = false) {
  const box = $("#generatorState");
  box && ($("#generatorTitle").textContent = title, $("#generatorText").textContent = detail2, $("#generatorSpin").hidden = !busy, box.classList.toggle("is-working", busy), $("#modelStatus").textContent = title);
}
async function apiPost(path, body, code) {
  const response = await fetch(path, { method: "POST", headers: { "content-type": "application/json", "x-naiwa-access-code": code }, body: JSON.stringify(body) });
  let result;
  try {
    result = await response.json();
  } catch {
    throw Error("服务器没有返回正确的数据；请部署并配置服务端接口");
  }
  if (!response.ok) throw Error(result.error || `服务器错误：${response.status}`);
  return result;
}
function extractAssetURLs(task) {
  const outputs = task?.outputs || [], result = [];
  function dive(v) {
    if (v) {
      if (Array.isArray(v)) {
        v.forEach(dive);
        return;
      }
      if (typeof v == "string") {
        if (v.startsWith("https://")) result.push(v);
        else try {
          dive(JSON.parse(v));
        } catch {
        }
        return;
      }
      if (typeof v == "object") for (const a of ["content", "url", "uri", "downloadUrl", "modelUrl", "glbUrl", "zipUrl", "fileUrl", "files"]) dive(v[a]);
    }
  }
  return dive(outputs), [...new Set(result)];
}
let modelToolsPromise = null;
async function ensureModelTools() {
  return window.NaiwaModel ? window.NaiwaModel : (modelToolsPromise || (modelToolsPromise = import(window.__NAIWA_MODEL_MODULE_DATA__ || "./model-io.mjs").then(() => {
    if (!window.NaiwaModel) throw Error("3D查看器没有正确初始化");
    return window.NaiwaModel;
  }).catch((e) => {
    throw modelToolsPromise = null, Error("3D模块加载失败，请检查网络或重新打开网页：" + String(e.message || e));
  })), modelToolsPromise);
}
async function modelViewerWithURL(url) {
  await (await ensureModelTools()).loadURL(url, "Lux3D · 奶蛙模型"), modelSource = "lux";
}
const LUX3D_WORKSPACE = "https://3d.aholo.cn/lux3d/home", LUX3D_KEYS = "https://labs.aholo.cn/api-keys", LUX3D_LOCAL = "http://127.0.0.1:4173", LUX3D_JOB_KEY = "zaowu_lux3d_job_v1";
let luxConfig = { ready: false, csrf: "" }, luxJob = null, luxReference = null;
async function luxAPI(path, body) { return IslandPreview.luxRequest(path, body); }

function luxShowConnection() {
  const element = document.getElementById("luxConnectionStatus");
  element && (element.dataset.connected = String(luxConfig.ready), element.textContent = luxConfig.ready ? "Aholo 中国区已连接" : "待连接");
  const button = document.getElementById("luxConnect");
  button && (button.textContent = luxConfig.ready ? "连接设置" : "连接 Aholo API");
}
async function luxRefreshConfig() {
  if (location.protocol === "file:") return luxShowConnection(), luxConfig;
  try {
    luxConfig = await luxAPI("config");
  } catch {
    luxConfig = { ready: false, csrf: "" };
  }
  return luxShowConnection(), luxConfig;
}
async function luxSnapshot() {
  const source = fusionImage;
  if (!source) throw Error("请先生成或导入融合图片，再生成对应的模型");
  return { image: source.startsWith("data:image/") ? source : await toDataURI(await (await fetch(source)).blob()), name: ($("#customName").value || selected?.name || "我的角色").trim().slice(0, 80) };
}
function luxShowReference(reference) {
  luxReference = reference;
  const card = $("#luxReference");
  !card || !reference || (card.hidden = false, $("#luxReferenceImage").src = reference.image, $("#luxReferenceName").textContent = reference.name);
}
function luxSaveJob() {
  try {
    localStorage.setItem(LUX3D_JOB_KEY, JSON.stringify(luxJob));
  } catch {
  }
}
let islandModelTimer = null, islandModelStarted = 0;
function islandHideModelProgress() {
  $("#islandModelProgress").hidden = true;
  $("#modelStatus").setAttribute("aria-live", "polite");
  clearInterval(islandModelTimer);
  islandModelTimer = null;
  islandModelStarted = 0;
}
function islandRenderModelProgress(phase, title, detail, busy) {
  const panel = $("#islandModelProgress");
  const modelVisible = Boolean(window.NaiwaModel?.ready);
  const showRecovery = Boolean(luxJob?.taskid && luxJob.status !== "failed" && !modelVisible);
  const activePhase = { prepare: 0, upload: 1, generate: 2, ready: 3 }[phase];
  if (!busy && !showRecovery && (phase !== "error" || modelVisible)) {
    islandHideModelProgress();
    return;
  }
  panel.hidden = false;
  $("#modelStatus").setAttribute("aria-live", "off");
  panel.dataset.busy = String(busy);
  panel.dataset.phase = phase;
  const step = $("#islandModelStep"), meter = $("#islandModelMeter");
  const stepCopy = activePhase === undefined ? "任务状态" : "第 " + (activePhase + 1) + " / 4 步";
  if (step.textContent !== stepCopy) step.textContent = stepCopy;
  const headline = $("#islandModelProgressTitle"), caption = $("#islandModelProgressDetail");
  if (headline.textContent !== title) headline.textContent = title;
  if (caption.textContent !== detail) caption.textContent = detail;
  if (busy) $("#start3DFromPrint").textContent = title;
  meter.hidden = activePhase === undefined;
  if (activePhase !== undefined) {
    meter.value = activePhase;
    meter.setAttribute("aria-valuetext", "已完成 " + activePhase + " 项，共 4 项");
  }
  const resume = $("#islandModelContinue");
  resume.hidden = busy || !showRecovery;
  resume.textContent = luxJob?.status === "complete" ? "重新载入预览" : "继续查看任务";
  resume.onclick = () => void luxResumeJob();
  const elapsed = $("#islandModelElapsed");
  elapsed.hidden = !busy;
  if (busy && islandModelTimer === null) {
    islandModelStarted = Date.now();
    const updateElapsed = () => {
      const seconds = Math.floor((Date.now() - islandModelStarted) / 1000);
      const minutes = Math.floor(seconds / 60);
      elapsed.textContent = "已等 " + (minutes ? minutes + " 分 " : "") + (seconds % 60) + " 秒";
    };
    updateElapsed();
    islandModelTimer = setInterval(updateElapsed, 1000);
  } else if (!busy) {
    clearInterval(islandModelTimer);
    islandModelTimer = null;
    islandModelStarted = 0;
  }
}
function luxStage(phase, title, detail2, busy = false) {
  islandRenderModelProgress(phase, title, detail2, busy);
  updateModelState(title, detail2, busy), $("#luxTask").hidden = false, $("#luxTaskTitle").textContent = title, $("#luxTaskDetail").textContent = detail2, $("#luxTaskId").textContent = luxJob?.taskid ? "任务编号 " + luxJob.taskid : "";
  const order = ["upload", "generate", "ready"], current = order.indexOf(phase);
  $$("#luxSteps li").forEach((item, index) => {
    item.classList.toggle("is-current", index === current), item.classList.toggle("is-done", index < current);
  }), $("#luxResume").hidden = busy || !luxJob?.taskid || luxJob.status === "failed", $("#luxResume").textContent = luxJob?.status === "complete" ? "重新载入模型" : "继续查询";
}
function luxBusy(value) {
  modelBusy = value;
  for (const selector of ["#generate3D", "#start3DFromPrint", "#retextureModel", "#exportModelBtn", "#luxResume"]) {
    const button = $(selector);
    button && (button.disabled = value, button.setAttribute("aria-busy", String(value)));
  }
  $("#generate3D").textContent = value ? "✳ Lux3D 正在处理中…" : "⬡ 用融合图片生成3D模型 ↗";
}
function luxHandoff(reference) {
  const form = document.createElement("form");
  form.method = "POST", form.action = LUX3D_LOCAL + "/lux3d/open";
  for (const [name, value] of Object.entries(reference)) {
    const input = document.createElement("input");
    input.type = "hidden", input.name = name, input.value = value, form.appendChild(input);
  }
  document.body.appendChild(form), form.submit();
}
async function luxOpenConnection(generateAfter = false, suppliedReference = null) {
  if (modelBusy) { toast("请先等当前建模任务返回。"); return; }
  let reference = suppliedReference;
  if (!reference) try {
    reference = await luxSnapshot();
  } catch {
    reference = luxReference;
  }
  const imageMarkup = reference ? `<div class="lux-dialog-reference"><img decoding="async" loading="lazy"  src="${reference.image}" alt="本次模型的融合参考图"><div><b>${safeText(reference.name)}</b><small>按这张融合图生成几何、配色和材质<br>G1 · 彩色 PBR · 30万面</small></div></div>` : "";
  if (location.protocol === "file:") {
    openModal(`<div class="lux-connection-dialog"><span class="dialog-tag">AHOLO LUX3D / 图生3D</span><h2 id="dialogTitle">把这张融合图带到建模工作台</h2>${imageMarkup}<p>在工作台连接 Aholo API 后，即可生成对应的彩色模型。当前融合图会一起带过去。</p><div class="dialog-actions"><button class="btn btn-hot" id="luxOpenLocal">打开建模工作台 ↗</button><a class="text-link" href="${LUX3D_WORKSPACE}" target="_blank" rel="noopener noreferrer">Lux3D 官方工作台 ↗</a></div><p class="lux-key-note">本地预览服务需保持运行。也可以运行项目内的「启动奶蛙工作台.cmd」。</p></div>`), $("#luxOpenLocal").onclick = () => reference ? luxHandoff(reference) : location.assign(LUX3D_LOCAL + "/#/print");
    return;
  }
  const connection = await luxRefreshConfig();
  if (!connection.csrf) { toast(IslandPreview.modelMessage); return; }
  openModal(`<div class="lux-connection-dialog"><span class="dialog-tag">AHOLO LUX3D / 图生3D</span><h2 id="dialogTitle">${luxConfig.ready ? "Lux3D 已连接" : "连接 Aholo API，生成彩色模型"}</h2>${imageMarkup}<form id="luxConnectForm"><label for="luxApiKey" class="lux-key-label">Lux3D 中国区 API Key${luxConfig.ready ? "（更换时填写）" : ""}</label><input id="luxApiKey" class="lux-key-input" type="password" autocomplete="off" spellcheck="false" placeholder="粘贴你的中国区 API Key" ${luxConfig.ready ? "" : "required"}><div class="lux-key-help"><span>密钥通过加密安全会话连接，仅用于你的账号</span><a href="${LUX3D_KEYS}" target="_blank" rel="noopener noreferrer">获取 API Key ↗</a></div><p class="lux-error" id="luxConnectError" role="alert" hidden></p><div class="dialog-actions"><button type="submit" class="btn btn-hot" id="luxSaveKey">${generateAfter ? "连接并生成模型" : "保存连接"}</button>${luxConfig.ready ? '<button type="button" class="btn btn-outline" id="luxDisconnect">断开连接</button>' : ""}</div></form><p class="lux-key-note">生成会使用你的 Aholo 额度。单张图片未展示的背面与遮挡部件由模型推断。</p></div>`), $("#luxConnectForm").onsubmit = async (event) => {
    event.preventDefault();
    const input = $("#luxApiKey"), error = $("#luxConnectError"), button = $("#luxSaveKey"), apiKey = input.value.trim();
    input.value = "", error.hidden = true, button.disabled = true, button.textContent = "正在验证连接…";
    try {
      if (apiKey) { await luxAPI("connect", { apiKey }); nrClearPayer(); }
      else if (!luxConfig.ready) throw Error("请先填写中国区 API Key");
      await nrRefreshAPI(), closeModal(), generateAfter && reference ? await luxStartGeneration(reference) : toast("Lux3D 已连接，可以生成彩色模型了");
    } catch (cause) {
      error.isConnected && (error.textContent = cause.message, error.hidden = false);
    } finally {
      button.isConnected && (button.disabled = false, button.textContent = generateAfter ? "连接并生成模型" : "保存连接");
    }
  };
  const disconnect = $("#luxDisconnect");
  disconnect && (disconnect.onclick = async () => {
    try { await luxAPI("disconnect", {}); nrClearPayer(); await nrRefreshAPI(); closeModal(); toast("已断开 Aholo 连接。"); } catch (error) { toast(error.message); }
  });
}
async function luxPollTask(taskid, label, phase = "generate") {
  let failures = 0;
  for (let attempt = 0; attempt < 240; attempt++) {
    let result;
    try {
      result = await luxAPI("status?taskid=" + encodeURIComponent(taskid)), failures = 0;
    } catch (error) {
      if (["KEY_REQUIRED", "KEY_INVALID", "SESSION_EXPIRED"].includes(error.code) || ++failures >= 3) throw error;
      await new Promise((resolve) => setTimeout(resolve, 2500));
      continue;
    }
    const status = Number(result.task.status);
    if (status === 3) return result;
    if ([4, 6].includes(status)) {
      const error = Error(status === 6 ? "Lux3D 任务已取消" : "Lux3D 本次生成未成功，可查看官方工作台后重试");
      throw error.code = "TASK_FAILED", error;
    }
    luxStage(phase, label + (status === 0 ? " · 排队中" : " · 云端处理中"), "云端完成后会自动载入，可以先逛岛上的其他页面。", true), await new Promise((resolve) => setTimeout(resolve, 2500));
  }
  throw Error("任务仍在处理，已保存任务编号，可以稍后继续查询");
}
async function luxApplyResult(result, job) {
  if (!result.assets.glb) throw Error("任务已完成，但尚未返回 GLB；可稍后继续查询或在官方工作台下载");
  const owner = job.reference.workshopAccount || assetOwner(), payerEpoch = window.NaiwaPersonalAPI?.epoch, glb = result.assets.glb, zip = result.assets.zip;
  generatedModel = { glb: glb.url, zip: zip?.url, taskid: job.taskid, glbAssetId: glb.id, referenceImage: job.reference.image, referenceName: job.reference.name }, $("#modelDownload").href = glb.url, $("#modelDownload").hidden = false, $("#modelDownload").textContent = "↓ 下载彩色GLB", $("#modelDownload").download = job.reference.name + ".glb", IslandPreview.bindModelDownload($("#modelDownload"), glb.url, job.reference.name);
  const archive = $("#luxDownloadZip");
  archive.hidden = !zip, zip && (archive.href = zip.url, archive.download = job.reference.name + "-PBR.zip"), luxShowReference(job.reference), job.status = "complete", luxJob = job, luxSaveJob(), luxStage("ready", "枣好啦，正在摆上展台", "正在下载彩色模型并打开预览。", true);
  let archiveWarning = "";
  try {
    const { blob, archived } = await assetArchiveModel(glb.url, job, owner);
    if (owner !== assetOwner() || payerEpoch !== window.NaiwaPersonalAPI?.epoch) return;
    archived && !job.archived && (job.archived = true, luxSaveJob()), archived || (archiveWarning = " 当前浏览器未能保存创作记录，请下载彩色 GLB 备份。");
    const info = await (await ensureModelTools()).loadGLB(blob, job.reference.name);
    modelSource = "lux", $("#modelColorStatus").textContent = (info.colorSummary || "已保留模型的原始材质和贴图。") + " 参考图已固定为「" + job.reference.name + "」，可对照检查服装、配件与背面。" + archiveWarning, luxStage("ready", "彩色3D模型已就位", "可拖动旋转、滚轮缩放，或导出彩色 GLB"), toast(archiveWarning.trim() || "枣好啦！拖动看看每一面。");
  } catch (error) {
    luxStage("ready", "模型已生成，预览未载入", "可下载彩色 GLB，或点击「重新载入模型」重试预览"), $("#modelColorStatus").textContent = "模型文件已生成，预览未完成：" + String(error.message || error) + archiveWarning;
  }
}
async function luxStartGeneration(reference) {
  if (modelBusy) return;
  const payerEpoch = window.NaiwaPersonalAPI?.epoch;
  luxBusy(true), luxShowReference(reference);
  try {
    location.hash = "#/print", luxJob = null, window.NaiwaModel?.clear(), generatedModel = null, modelSource = "none", $("#modelDownload").hidden = true, $("#luxDownloadZip").hidden = true, luxStage("upload", "参考图上岛中", "正在备图，上传后会自动提交给 Aholo。", true);
    const image = wsReference?.image === reference.image ? reference.image : await compressImageData(reference.image, 1200, 0.92);
    if (payerEpoch !== window.NaiwaPersonalAPI?.epoch) throw Error("账号或 API 已切换，请重新生成。");
    const created = await IslandPreview.startModel(image);
    if (payerEpoch !== window.NaiwaPersonalAPI?.epoch) return;
    luxStage("generate", "这颗脑洞正在立体化", "已提交 Aholo，云端建模结束后会自动载入。", true);
    void ensureModelTools().catch(() => {});
    
    const job = { taskid: created.taskid, reference, kind: "generation", status: "pending", created: Date.now(), referenceHash: created.hash };
    luxJob = job;
    luxSaveJob();
    const result = await luxPollTask(job.taskid, "生成彩色模型");
    if (luxJob === job && payerEpoch === window.NaiwaPersonalAPI?.epoch) await luxApplyResult(result, job);
  } catch (error) {
    if (payerEpoch !== window.NaiwaPersonalAPI?.epoch) return;
    luxJob && error.code === "TASK_FAILED" && (luxJob.status = "failed", luxSaveJob()), luxStage("error", "这次建模还没完成", error.message), toast(error.message);
  } finally {
    luxBusy(false), $("#luxResume").hidden = !luxJob?.taskid || luxJob.status === "failed";
  }
}
async function generate3DModel() {
  if (modelBusy || uxImportedModelBusy) return;
  let reference, connected = false;
  luxBusy(true);
  islandRenderModelProgress("prepare", "这颗脑洞，准备立起来。", "正在整理参考图片、检查 Aholo 连接。", true);
  try {
    if (location.protocol === "file:") {
      reference = await luxSnapshot();
    } else {
      const [source, connection] = await Promise.all([luxSnapshot(), luxRefreshConfig()]);
      reference = source;
      connected = connection.ready;
    }
    luxShowReference(reference);
  } catch (error) {
    luxStage("error", "参考图还没准备好", error.message);
    toast(error.message);
  } finally {
    luxBusy(false);
  }
  if (!reference) return;
  if (connected) {
    await luxStartGeneration(reference);
  } else {
    islandHideModelProgress();
    await luxOpenConnection(true, reference);
  }
}

async function luxResumeJob() {
  if (modelBusy || uxImportedModelBusy || !luxJob) return;
  const job = luxJob, epoch = window.NaiwaPersonalAPI?.epoch;
  const phase = job.status === "complete" ? "ready" : "generate";
  let reconnect = false;
  luxBusy(true);
  islandRenderModelProgress(phase,
    "正在找回这颗脑洞", "正在查询已有任务。", true);
  try {
    if (!(await luxRefreshConfig()).ready) {
      reconnect = true;
      return;
    }
    if (luxJob !== job || epoch !== window.NaiwaPersonalAPI?.epoch) return;
    luxStage(phase, "继续查看建模任务", "找到结果后会自动载入预览。", true);
    void ensureModelTools().catch(() => {});
    const result = await luxPollTask(job.taskid, "查询建模任务", phase);
    if (luxJob === job && epoch === window.NaiwaPersonalAPI?.epoch) await luxApplyResult(result, job);
  } catch (error) {
    if (luxJob !== job || epoch !== window.NaiwaPersonalAPI?.epoch) return;
    if (error.code === "TASK_FAILED") {
      job.status = "failed";
      luxSaveJob();
    }
    luxStage("error", "暂时没能载入模型", error.message);
    toast(error.message);
  } finally {
    if (reconnect) islandHideModelProgress();
    luxBusy(false);
    $("#luxResume").hidden = !luxJob?.taskid || luxJob.status === "failed";
    if (reconnect) await luxOpenConnection(false);
  }
}

async function retextureCurrentModel() { toast("当前工坊支持 Lux3D 彩色建模和模型导出。"); }

async function exportCurrentModel() {
  if (modelBusy) return;
  const format = $("#modelExportFormat").value;
  if (format === "glb" && generatedModel?.glb && modelSource !== "local") {
    $("#modelDownload").click();
    return;
  }
  if (modelSource === "local" || ["gltf", "ply"].includes(format)) {
    try {
      if (!window.NaiwaModel?.ready) throw Error("请先载入模型");
      await window.NaiwaModel.exportLocal(format, Math.round(printSize * 10)), toast("模型已导出");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (!generatedModel?.glbAssetId) {
    toast("请先生成或导入模型");
    return;
  }
  if (await luxRefreshConfig(), !luxConfig.ready) {
    await luxOpenConnection(false);
    return;
  }
  const cloud = { obj: "obj_zip", fbx_zip: "fbx_zip", stl: "stl", "3mf": "3mf", usdz: "usdz" }[format];
  if (!cloud) {
    toast("请选择支持的导出格式");
    return;
  }
  luxBusy(true);
  try {
    const created = await luxAPI("export", { artifactId: generatedModel.glbAssetId, format: cloud }), file = (await luxPollTask(created.taskid, "转换 " + format.toUpperCase())).assets[cloud];
    if (!file) throw Error("Lux3D 尚未返回该格式文件，请在工作台查看任务 " + created.taskid);
    const link = document.createElement("a");
    link.href = file.url, link.download = (generatedModel.referenceName || "naiwa") + "." + (cloud.endsWith("_zip") ? "zip" : format), document.body.appendChild(link), link.click(), link.remove(), luxStage("ready", "模型已转换为 " + format.toUpperCase(), format === "stl" ? "STL 保存几何；保留颜色和贴图请使用彩色 GLB" : "转换文件已准备下载");
  } catch (error) {
    luxStage("error", "格式转换未完成", error.message), toast(error.message);
  } finally {
    luxBusy(false);
  }
}
async function verifyLux3DReady() {
  return luxRefreshConfig();
}
async function setupLux3D() {
  $("#luxConnect").onclick = () => void luxOpenConnection(false), $("#luxResume").onclick = () => void luxResumeJob();
  try {
    const saved2 = JSON.parse(localStorage.getItem(LUX3D_JOB_KEY) || "null");
    saved2?.taskid && saved2.reference?.image && (luxJob = saved2, luxShowReference(saved2.reference), luxStage(saved2.status === "complete" ? "ready" : "generate", saved2.status === "complete" ? "已有生成的模型" : "已保留上次任务", "任务 " + saved2.taskid + " · 可重新载入，无需重复生成"));
  } catch {
  }
  await luxRefreshConfig();
  const handoff = new URLSearchParams(location.search).get("reference");
  if (handoff && location.protocol !== "file:") try {
    const reference = await luxAPI("reference?id=" + encodeURIComponent(handoff));
    luxShowReference(reference), showFusionResult(reference.image, "imported"), $("#customName").value = reference.name, updatePreview(), history.replaceState(null, "", location.pathname + "#/print"), await luxOpenConnection(true, reference);
  } catch (error) {
    toast(error.message);
  }
}
function setupHeroStage() {
  const stage = $("#heroStage");
  if (!stage) return;
  const label = $("#heroStageName"), detail2 = $("#heroStageDesc");
  stage.querySelectorAll("[data-stage-character]").forEach((btn) => {
    const stageOnlyCharacter = {"id":"gold-frog","name":"金焰奶蛙","short":"金焰奶蛙","theme":"奶蛙系列","desc":"头顶金焰，系好蓝腰带，站上岛边的展台。","detail":"橙蓝战衣和金色发束，源自枣物岛的第一批角色实验。3D 预览是按参考图制作的展示模型。","image":"/zaowu-island/assets/image-30d52fe831beae6f.webp","model":"/zaowu-island/assets/cast/gold-frog.glb"};
    const char = btn.dataset.stageCharacter === stageOnlyCharacter.id ? stageOnlyCharacter : charById(btn.dataset.stageCharacter);
    btn.addEventListener("mouseenter", () => {
      label.textContent = char ? char.name : "奶蛙 · 原始形态", detail2.textContent = char ? char.desc : "所有神奇变身，都从这只圆滚滚的奶蛙开始。";
    }), btn.addEventListener("focus", () => {
      label.textContent = char ? char.name : "奶蛙 · 原始形态", detail2.textContent = char ? char.desc : "所有神奇变身，都从这只圆滚滚的奶蛙开始。";
    }), btn.addEventListener("click", () => {
      frogClickEffect(btn), char ? setTimeout(() => openCharacterModal(char), 185) : label.textContent = "原版奶蛙：变身前也很可爱";
    }), btn.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const box = btn.getBoundingClientRect(), x = (e.clientX - box.left) / box.width - 0.5, y = (e.clientY - box.top) / box.height - 0.5;
      btn.style.setProperty("--turn", (x * 18).toFixed(1) + "deg"), btn.style.setProperty("--dip", (-y * 12).toFixed(1) + "deg");
    }), btn.addEventListener("pointerleave", () => {
      btn.style.setProperty("--turn", "0deg"), btn.style.setProperty("--dip", "0deg");
    });
  });
}
async function setupModelViewer(files, { fromAsset = false } = {}) {
  const list = Array.from(files || []);
  if (!list.length) return;
  const owner = assetOwner(), btn = $("#modelUpload").closest("label");
  btn.setAttribute("aria-busy", "true");
  try {
    const viewer = await ensureModelTools(), obj = fromAsset ? { name: list[0].name, size: await viewer.loadGLB(list[0], list[0].name.replace(/\.glb$/i, "")) } : await viewer.loadFiles(list);
    if (owner !== assetOwner()) {
      viewer.clear();
      return;
    }
    return generatedModel = null, modelSource = "local", $("#modelDownload").hidden = true, $("#modelStatus").textContent = "本地模型：" + obj.name + " · 可360°旋转", $("#modelColorStatus").textContent = obj.size?.colorSummary || "已导入模型，正在保留其自身材质。", toast("模型已导入！可拖动旋转、滚轮缩放及按格式导出"), obj;
  } catch (e) {
    $("#modelStatus").textContent = "模型导入失败：" + String(e.message || e), toast("导入失败：" + String(e.message || e).slice(0, 55));
  } finally {
    btn.removeAttribute("aria-busy");
  }
}
function init() {
  document.addEventListener("island:download-error", () => toast("模型暂时下载失败，请稍后重试。"));
  saved = readSaved(), updateCounts(), renderFeatured(), selectCharacter(null), renderCollection(), window.addEventListener("hashchange", navigate), navigate(), $("#hamburger").onclick = () => {
    let b = $(".nav-menu").classList.toggle("open");
    $("#hamburger").setAttribute("aria-expanded", String(b));
  }, $("#quickCollection").onclick = () => location.hash = "#/collection", $("#shuffleFeatured").onclick = () => {
    window.featuredOrder = [...CHARACTERS].sort(() => Math.random() - 0.5), renderFeatured(), toast("岛民们重新排队啦～");
  }, $("#mixRange").addEventListener("input", (e) => {
    mix = Number(e.target.value), invalidateFusion();
  }), setupChips("vibeChips", (x) => {
    vibe = x;
  }), setupChips("gearChips", (x) => {
    gear = x;
  }), $("#customName").addEventListener("input", updatePreview), $("#randomName").onclick = randomName, $("#randomLook").onclick = () => {
    selectCharacter(CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)].id), toast("咕噜！看看这位岛民的新样子");
  }, $("#referenceUpload").addEventListener("change", (event) => {
    uxLoadReference(event.target.files?.[0]);
  }), $("#useLuffyExample").onclick = useLuffyExample, $("#generateFusion").onclick = generateFusion, $("#generatedImageUpload").addEventListener("change", async (e) => {
    let f = e.target.files?.[0];
    if (f) try {
      let img = await optimizeUpload(f);
      showFusionResult(img, "imported"), toast("融合图已经导入，可以收藏或下载啦！");
    } catch (e2) {
      toast(e2.message || "融合图片导入失败");
    }
  }), $("#downloadFusion").onclick = downloadFusion, $("#saveCreation").onclick = () => saveItem(makeSaved(customUpload ? null : selected)), $("#generate3D").onclick = generate3DModel, $("#start3DFromPrint").onclick = generate3DModel, setupOriginalNaiwaVideo(), setupHeroStage(), setupFrogSound(), window.njLuxSetup = setupLux3D(), setupCommunity(), setupUserExperience(), setupWorkshopWorkspace(), islandSetupCreator(), setupRelease(), setupAccount(), setupAssets(), $$(".filter-btn").forEach((btn) => btn.onclick = () => {
    $$(".filter-btn").forEach((x) => x.classList.remove("active")), btn.classList.add("active"), currentFilter = btn.dataset.filter, renderCollection();
  }), $$(".size-option").forEach((btn) => btn.onclick = () => {
    $$(".size-option").forEach((x) => x.classList.remove("selected")), btn.classList.add("selected"), printSize = Number(btn.dataset.size), toast(`已选择 ${printSize}cm 的目标尺寸，导出与制作前请确认实际比例`);
  }), $("#printInfoBtn").onclick = openTechModal, $("#modelUpload").addEventListener("change", (e) => {
    e.target.files?.length && setupModelViewer(e.target.files);
  }), $("#exportModelBtn").onclick = exportCurrentModel, $("#retextureModel").onclick = retextureCurrentModel, $("#modelResetView").onclick = () => {
    window.NaiwaModel?.resetView(), toast("已重置为正面站立视角");
  }, $("#modelUpright").onclick = () => {
    window.NaiwaModel?.upright(), toast("已将模型旋转90°；可继续调整正面朝向");
  }, $("#modelFrontTurn").onclick = () => {
    window.NaiwaModel?.turnFront(), toast("模型已转向90°；重置视角可恢复正面观察");
  }, $("#modelRotateToggle").onclick = () => {
    const b = $("#modelRotateToggle"), yes = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", String(yes)), b.textContent = yes ? "↻ 自动旋转：开" : "↻ 自动旋转：关", window.NaiwaModel?.setRotate(yes);
  }, $("#dialogClose").onclick = closeModal;
  let backdropPress = false;
  $("#dialogBackdrop").addEventListener("pointerdown", (e) => {
    backdropPress = e.target.id === "dialogBackdrop";
  }), $("#dialogBackdrop").addEventListener("click", (e) => {
    backdropPress && e.target.id === "dialogBackdrop" && !$("#dialogContent form") && closeModal(), backdropPress = false;
  }), document.addEventListener("keydown", (e) => {
    e.key === "Escape" && !$("#dialogBackdrop").hidden && closeModal();
  });
}
document.readyState !== "complete" ? document.addEventListener("DOMContentLoaded", init, { once: true }) : queueMicrotask(init);
function setupOriginalNaiwaVideo() {
  const button = document.querySelector(".stage-toy.toy-center"), video = document.getElementById("naiwaOriginalVideo"), canvas = document.getElementById("naiwaOriginalCanvas");
  if (!button || !video || !canvas) return;
  const label = $("#islandFrogSound"), crop = { x: 75, y: 145, width: 590, height: 825 };
  let fast = true, loaded = false, ready = false, inView = false, hasClicked = false, looping = false, frameCallback = null, lastDraw = 0, context, visited, queue;
  function resetLabel() {
    button.classList.toggle("is-original-speaking", !video.muted), label.setAttribute("aria-pressed", String(!video.muted)), label.textContent = video.muted ? "♫ 播放奶蛙原声" : "♫ 关闭奶蛙原声";
  }
  function visible() {
    return !document.hidden && inView && (!location.hash || location.hash === "#/home" || location.hash === "#") && document.getElementById("dialogBackdrop").hidden;
  }
  function cancelFrames() {
    frameCallback !== null && (video.cancelVideoFrameCallback ? video.cancelVideoFrameCallback(frameCallback) : cancelAnimationFrame(frameCallback), frameCallback = null);
  }
  function drawFallback() {
    const now = performance.now();
    if (now - lastDraw < 66 || video.readyState < 2 || video.seeking) return;
    lastDraw = now, context ||= canvas.getContext("2d", { willReadFrequently: true });
    const targetWidth = Math.min(440, Math.max(300, Math.round(button.clientWidth * Math.min(devicePixelRatio || 1, 2))));
    canvas.width !== targetWidth && (canvas.width = targetWidth, canvas.height = Math.round(targetWidth * crop.height / crop.width), context.imageSmoothingQuality = "high");
    const w = canvas.width, h = canvas.height, n = w * h;
    visited ||= new Uint8Array(n), queue ||= new Uint32Array(n), context.drawImage(video, crop.x, crop.y, crop.width, crop.height, 0, 0, w, h);
    const frame = context.getImageData(0, 0, w, h), pixels = frame.data;
    visited.fill(0);
    let head = 0, tail = 0;
    function add(index) {
      if (visited[index]) return;
      visited[index] = 1;
      const p = index * 4, r = pixels[p], g = pixels[p + 1], b = pixels[p + 2], min = Math.min(r, g, b), max = Math.max(r, g, b);
      min > 215 && max - min < 30 && (queue[tail++] = index);
    }
    for (let x = 0; x < w; x++) add(x), add((h - 1) * w + x);
    for (let y = 1; y < h - 1; y++) add(y * w), add(y * w + w - 1);
    for (; head < tail; ) {
      const index = queue[head++], p = index * 4, min = Math.min(pixels[p], pixels[p + 1], pixels[p + 2]), a = Math.max(0, Math.min(1, (250 - min) / 35));
      if (pixels[p + 3] = Math.round(a * 255), a > 0 && a < 1) for (let c = 0; c < 3; c++) pixels[p + c] = Math.max(0, Math.min(255, (pixels[p + c] - 255 * (1 - a)) / a));
      const x = index % w;
      x > 0 && add(index - 1), x < w - 1 && add(index + 1), index >= w && add(index - w), index < n - w && add(index + w);
    }
    context.putImageData(frame, 0, 0), canvas.style.backgroundImage = "none";
  }
  function tick() {
    if (frameCallback = null, !visible() || video.paused) return;
    fast || drawFallback(), canvas.dataset.frameTime = video.currentTime.toFixed(3);
    const end = fast ? video.duration : 14.35;
    !looping && video.currentTime >= end - 0.04 && (looping = true, resetLabel(), video.currentTime = fast ? 0 : 3.05), schedule();
  }
  function schedule() {
    frameCallback !== null || !visible() || video.paused || (frameCallback = video.requestVideoFrameCallback ? video.requestVideoFrameCallback(tick) : requestAnimationFrame(tick));
  }
  function load(useFast = true) {
    cancelFrames(), loaded = true, ready = false, fast = useFast, video.hidden = true, canvas.hidden = false, video.src = useFast ? video.dataset.fastSrc : video.dataset.fallbackSrc, video.preload = "auto", video.load();
  }
  let waitingForPosters = false;
  function loadAfterPosters() {
    if (waitingForPosters || matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) return;
    waitingForPosters = true;
    const posters = [...$$("#heroStage .stage-toy img")].map(image => image.decode());
    Promise.race([Promise.allSettled(posters), new Promise(resolve => setTimeout(resolve, 1800))]).then(() => {
      waitingForPosters = false;
      if (!loaded && visible()) load(!!video.canPlayType('video/webm; codecs="vp9,opus"'));
    });
  }
  function updateVisibility() {
    const active = visible();
    button.closest(".hero-stage").classList.toggle("is-offscreen", !active), active ? loaded ? ready && video.play().then(schedule).catch(() => {
    }) : loadAfterPosters() : (cancelFrames(), video.pause(), video.muted = true, resetLabel());
  }
  function playWithSound() {
    if (hasClicked && !video.muted) {
      video.muted = true, resetLabel();
      return;
    }
    hasClicked = true, loaded || load(!!video.canPlayType('video/webm; codecs="vp9,opus"')), looping = false, video.muted = false, video.volume = 1, video.currentTime = fast ? 0 : 3.05, resetLabel(), video.play().then(schedule).catch(() => {
      label.textContent = "♫ 点击重试原声";
    });
  }
  video.addEventListener("loadedmetadata", () => {
    fast || (video.currentTime = 3.05);
  }), video.addEventListener("loadeddata", () => {
    if (fast) {
      const test = document.createElement("canvas");
      test.width = test.height = 1;
      const ctx = test.getContext("2d", { willReadFrequently: true });
      if (ctx.drawImage(video, 0, 0, 1, 1, 0, 0, 1, 1), ctx.getImageData(0, 0, 1, 1).data[3] > 10) {
        load(false);
        return;
      }
      canvas.hidden = true, video.hidden = false;
    }
    ready = true, visible() && video.play().then(schedule).catch(() => {
    });
  }), video.addEventListener("playing", schedule), video.addEventListener("seeked", () => {
    looping = false, fast || drawFallback(), schedule();
  }), video.addEventListener("ended", () => {
    resetLabel(), video.currentTime = fast ? 0 : 3.05, looping = false, visible() && video.play().then(schedule).catch(() => {
    });
  }), video.addEventListener("error", () => {
    fast ? load(false) : label.textContent = "视频加载失败，点击重试";
  }), new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting, updateVisibility();
  }, { rootMargin: "80px" }).observe(button), new MutationObserver(updateVisibility).observe(document.getElementById("dialogBackdrop"), { attributes: true, attributeFilter: ["hidden"] }), window.addEventListener("hashchange", updateVisibility), document.addEventListener("visibilitychange", updateVisibility), window.addEventListener("pagehide", () => {
    cancelFrames(), video.pause();
  }), window.NaiwaOriginalVideo = { playWithSound, video, canvas, crop, get start() {
    return fast ? 0 : 3.05;
  }, get end() {
    return fast ? video.duration : 14.35;
  }, get mode() {
    return fast ? "native-alpha" : "small-canvas-fallback";
  } }, label.onclick = playWithSound, resetLabel();
}
async function njPublishImage(source) {
  let image;
  for (const [size, quality] of [[960, 0.86], [800, 0.78], [640, 0.7], [480, 0.65]]) if (image = await compressImageData(source, size, quality), image.length <= 73e4) return image;
  throw Error("图片仍然过大，请换一张图片重试");
}
let njConfiguration = null, njFilter = "all", njPublicWorks = [], njPublishedWorkId = null;
const njAPI = async (path, body) => {
  const response = await fetch("/api/community/" + path, { method: body === void 0 ? "GET" : "POST", cache: "no-store", credentials: "same-origin", headers: body === void 0 ? {} : { "Content-Type": "application/json", "x-naiwa-csrf": njConfiguration?.csrf || "" }, ...body === void 0 ? {} : { body: JSON.stringify(body) } }), value = await response.json().catch(() => ({}));
  if (!response.ok) throw Error(value.error || "暂时无法提交，请稍后重试");
  return value;
};
async function njConfig() {
  return window.njLuxSetup && await window.njLuxSetup, njConfiguration = await njAPI("config"), njConfiguration;
}
function njArtwork(id) {
  return charById(id)?.image || "/zaowu-island/assets/cast/avatar.webp";
}
function njLoadArt() {
  document.querySelectorAll(".page.is-active img[data-nj-art]").forEach((image) => {
    image.getAttribute("src") || (image.src = njArtwork(image.dataset.njArt));
  });
}
function njWorkCard(item) {
  const official = item.official !== false, title = item.title || item.name, description = official ? "官方概念示例 · 制作前需确认工艺" : "创作者：" + (item.author || "枣友会成员");
  return `<article class="nj-work-card"><div class="nj-work-image" style="background:${official && item.bg || "#fff1d5"}"><img decoding="async"  src="${safeText(item.image)}" alt="${safeText(title)}" loading="lazy" decoding="async"><span class="nj-work-tag">${official ? "官方灵感 · 非成员投稿" : "枣友会成员作品"}</span></div><div class="nj-work-body"><h3>${safeText(title)}</h3><p>${safeText(description)}</p><div class="nj-work-actions"><button class="btn btn-outline" type="button" data-nj-make="${safeText(item.id)}">${official ? "改枣同款 ↗" : "查看作品 ↗"}</button><button class="btn btn-soft" type="button" data-nj-want="${safeText(item.id)}">♡ 想做成实物</button></div></div></article>`;
}
function njAllWorks() {
  return [...njPublicWorks, ...CHARACTERS.map((item) => ({ ...item, title: item.name, official: true }))];
}
function njRenderGallery() {
  const list = njAllWorks().filter((item) => njFilter === "all" || njFilter === "members" && !item.official || njFilter === "official" && item.official || njFilter === "campus" && (item.id === "tree-frog" || item.category === "campus"));
  document.getElementById("njGallery").innerHTML = list.length ? list.map(njWorkCard).join("") : '<div class="nj-empty"><b>这里，给你的脑洞留了个位置。</b><p>暂时还没有成员发布二创。创作后即可自愿公开分享。</p><button class="btn btn-hot" data-nj-action="submit">投稿我的作品 ↗</button></div>';
}
function njCurrentWork() {
  const image = fusionImage;
  return image ? { title: document.getElementById("customName").value || selected?.name || "我的角色", image, presetId: !fusionImage && !customUpload ? selected?.id : null } : null;
}
function njBindWorkButtons() {
  document.addEventListener("click", (event) => {
    const make = event.target.closest("[data-nj-make]"), want = event.target.closest("[data-nj-want]");
    if (make) {
      const work = njAllWorks().find((item) => item.id === make.dataset.njMake);
      work?.official ? (selectCharacter(work.id), location.hash = "#/create") : work && openModal(`<span class="dialog-tag">枣友会成员作品</span><img decoding="async" loading="lazy"  class="dialog-art" src="${safeText(work.image)}" alt="${safeText(work.title)}"><h2>${safeText(work.title)}</h2><p>创作者：${safeText(work.author || "枣友会成员")}</p>`);
    }
    if (want) {
      const work = njAllWorks().find((item) => item.id === want.dataset.njWant);
      work && njOpenForm("physical", work);
    }
  });
}
function njField(label, name, placeholder = "", type = "text", required = false) {
  return `<div class="nj-field"><label for="nj-${name}">${label}${required ? " *" : ""}</label><input id="nj-${name}" name="${name}" type="${type}" placeholder="${placeholder}" maxlength="${name === "contact" ? "180" : "120"}" ${required ? "required" : ""}></div>`;
}
async function njOpenForm(kind, work) {
  if (kind === "submit") {
    work === void 0 && (work = location.hash === "#/create" ? njCurrentWork() : null);
    try {
      await njConfig();
    } catch (error) {
      toast(error.message || "账号状态读取失败，请重试");
      return;
    }
    if (!njConfiguration.member?.account) {
      window.NaiwaAccount.open("email", () => njOpenForm(kind, work));
      return;
    }
  }
  if (kind === "physical" && !work && (work = njCurrentWork(), !work)) {
    toast("先生成、选择或导入一张融合图片，再预约制作实物");
    return;
  }
  const titles = { join: ["首批共创成员招募", "预约加入枣友会", "留下联系方式，群入口和首期活动发布后由团队联系你。"], idea: ["校园共创提案", "留下你的校园灵感", "一个学院、一段社团故事，或一件想变成实物的小东西。"], physical: ["从灵感到实物", "想把它拿在手里？", "先提交制作意向，我们会和你确认工艺、可行性与报价；此处不收款。"], campus: ["校园与创意合作", "聊聊你的项目", "告诉我们活动、数量和时间，团队会根据实际需求与你沟通。"], submit: ["你的脑洞值得被看见", "发布我的二创", "发布后直接展示到二创广场，枣友可以评分、点赞、想要和支持成团。"] };
  titles.purchase = ["实物商店", "预约这只实物奶蛙", "提交购买预约，团队确认数量、运费、交期和付款方式；当前不在线收款。"];
  const [tag, title, description] = titles[kind];
  let fields = njField(kind === "submit" ? "公开展示的创作者昵称" : "怎么称呼你", "name", kind === "submit" ? "这个昵称会随作品公开展示" : "昵称或联系人", "text", true);
  (kind === "join" || kind === "idea") && (fields += '<div class="nj-field"><label for="nj-role">你想以什么身份参与</label><select id="nj-role" name="role"><option>喜欢创作的伙伴</option><option>想体验实物的伙伴</option><option>学院或社团组织者</option></select></div>'), kind === "campus" && (fields += njField("学校、学院或组织", "organization", "例如：某学院 / 某社团", "text", true) + '<div class="nj-form-grid">' + njField("预计参与人数", "participants", "例如：30", "number") + njField("预计制作数量", "quantity", "例如：20", "number") + "</div>"), (kind === "physical" || kind === "purchase") && (fields += '<div class="nj-form-grid">' + njField("预计数量", "quantity", "先从一件或一个小批量开始", "number", true) + '<div class="nj-field"><label for="nj-size">希望的尺寸</label><select id="nj-size" name="size"><option>希望先沟通建议</option><option>6–8cm 小摆件</option><option>8–12cm 桌面摆件</option><option>其他尺寸</option></select></div></div>'), kind === "purchase" && (fields += '<p class="club-status-note">上架售价：' + clubMoney(work.campaign.estimatedPrice) + " / 件；运费与具体交期另行确认。提交后尚未付款，也未锁定库存。</p>"), (kind === "campus" || kind === "physical") && (fields += '<div class="nj-form-grid">' + njField("希望交付 / 活动日期", "date", "", "date") + '<div class="nj-field"><label for="nj-budget">预算范围（选填）</label><select id="nj-budget" name="budget"><option value="">先沟通方案</option><option>500元以内</option><option>500–2000元</option><option>2000–5000元</option><option>5000元以上</option></select></div></div>'), kind === "submit" && (fields += njField("作品名称", "workTitle", "给作品起一个名字", "text", true), fields += `<div class="nj-field"><label for="nj-artFile">作品图片 ${work?.image ? "（可更换）" : "*"}</label><input id="nj-artFile" type="file" accept="image/png,image/jpeg,image/webp" aria-describedby="njArtHelp"><p class="nj-form-note" id="njArtHelp">可以选择、粘贴或拖入 JPG、PNG、WEBP，最大 12MB。</p></div><img decoding="async" loading="lazy"  class="nj-form-preview" ${work?.image ? 'src="' + safeText(work.image) + '"' : "hidden"} alt="待公开的作品预览"><button type="button" class="btn btn-outline" id="njRestoreArt" hidden>恢复改枣所的图片</button>`), fields += njField("微信 / 手机 / 邮箱" + (kind === "submit" ? "（选填，不公开）" : ""), "contact", "选择一种方便联系你的方式", "text", kind !== "submit"), fields += '<div class="nj-field"><label for="nj-notes">' + (kind === "idea" ? "你的校园灵感 *" : "想补充的内容") + '</label><textarea id="nj-notes" name="notes" maxlength="1200" ' + (kind === "idea" ? "required" : "") + ' placeholder="' + (kind === "idea" ? "它属于哪个学院或社团？有什么特别的故事和装备？" : "用途、喜欢的风格，或其他需要提前说明的事项") + '"></textarea></div>', kind !== "submit" && work?.image && (fields += `<img decoding="async" loading="lazy"  class="nj-form-preview" src="${safeText(work.image)}" alt="当前作品参考"><p class="nj-form-note">关联作品：${safeText(work.title || work.name)}。制作方案与费用仍需另行确认。</p>`), kind !== "submit" && (fields += '<label class="nj-consent"><input type="checkbox" name="consent" required><span>我同意团队为本次预约或咨询联系我，信息不公开展示。请勿填写身份证或详细住址等无关信息。</span></label>'), kind === "submit" && (fields += '<label class="nj-consent"><input type="checkbox" name="publishConsent" required><span>我确认有权提交此作品，并同意直接公开展示作品、名称和我的创作者昵称。联系方式不公开。</span></label><label class="nj-consent"><input type="checkbox" name="commercialInterest"><span>我愿意进一步沟通实物开发，正式制作、销售授权与收益分配另行确认。</span></label>'), openModal(`<span class="dialog-tag">${tag}</span><h2 id="dialogTitle">${title}</h2><p>${description}</p><form id="njLeadForm" class="nj-form">${fields}<div class="nj-honeypot" aria-hidden="true"><label>网站<input name="website" tabindex="-1" autocomplete="off"></label></div><div class="nj-submit-bar"><p id="njFormStatus" class="nj-form-status" role="status" aria-live="polite"></p><button class="btn btn-hot" type="submit" id="njSubmitLead">${kind === "submit" ? "发布到二创广场" : kind === "purchase" ? "提交购买预约 · 未付款" : "提交" + (kind === "join" ? "入群预约" : "需求")} ↗</button></div></form>`);
  const form = document.getElementById("njLeadForm");
  form.noValidate = true;
  const button = form.querySelector("#njSubmitLead"), status = form.querySelector("#njFormStatus"), preview = form.querySelector(".nj-form-preview"), artFile = form.querySelector("#nj-artFile"), restoreArt = form.querySelector("#njRestoreArt");
  let artSource = work?.image || "", usingCurrentArt = !!artSource, artSelection = 0;
  function showArt(source) {
    artSource = source, preview.hidden = !source, source ? preview.src = source : preview.removeAttribute("src");
  }
  artFile && (restoreArt.onclick = () => {
    artSelection++, artFile.value = "", usingCurrentArt = true, showArt(work.image), restoreArt.hidden = true, button.disabled = false, status.textContent = "";
  }, artFile.addEventListener("change", async () => {
    const file = artFile.files[0];
    if (!file) return;
    const selection = ++artSelection;
    usingCurrentArt = false, showArt(""), restoreArt.hidden = !work?.image, button.disabled = true, status.dataset.error = "false", status.textContent = "正在读取作品图片…";
    try {
      const source = await optimizeUpload(file);
      if (selection !== artSelection) return;
      showArt(source), status.textContent = "";
    } catch (error) {
      if (selection !== artSelection) return;
      status.dataset.error = "true", status.textContent = error.message || "无法读取这张图片，请换一张再试。";
    } finally {
      selection === artSelection && (button.disabled = false);
    }
  })), kind === "submit" && work?.title && (form.elements.workTitle.value = work.title), kind === "submit" && njConfiguration.member && (form.elements.name.value = njConfiguration.member.nickname), (kind === "physical" || kind === "purchase") && (form.elements.quantity.value = "1", form.elements.quantity.min = "1", form.elements.quantity.max = "500"), form.addEventListener("submit", async (event) => {
    if (event.preventDefault(), !button.disabled) {
      if (!form.checkValidity()) {
        status.dataset.error = "true", status.textContent = kind === "submit" ? "请填写必填信息，并勾选作品公开展示授权。" : "请填写必填信息，并勾选联系授权。", form.reportValidity();
        return;
      }
      if (kind === "submit" && !artSource) {
        status.dataset.error = "true", status.textContent = "请先选择、粘贴或拖入一张作品图片。", artFile.focus();
        return;
      }
      button.disabled = true, form.dataset.submitting = "true", status.dataset.error = "false", status.textContent = "正在提交，请稍候…", artFile && (artFile.disabled = true, restoreArt.disabled = true);
      try {
        await njConfig();
        const fields2 = Object.fromEntries(new FormData(form).entries());
        if (fields2.consent = kind === "submit" ? !!form.elements.publishConsent?.checked : form.elements.consent.checked, fields2.publishConsent = !!form.elements.publishConsent?.checked, fields2.commercialInterest = !!form.elements.commercialInterest?.checked, fields2.kind = kind, fields2.source = location.hash, fields2.requestId = form.dataset.requestId ||= crypto.randomUUID(), kind === "purchase" && (fields2.productId = work.id), artSource) {
          let data = artSource;
          if (!data.startsWith("data:")) {
            const response = await fetch(data);
            if (!response.ok) throw Error("暂时无法读取关联的图片，请重试或重新选择。");
            data = await toDataURI(await response.blob());
          }
          fields2.image = await njPublishImage(data), fields2.workTitle = fields2.workTitle || work?.title || work?.name || "奶蛙作品", fields2.presetId = usingCurrentArt && (work?.presetId || work?.id) || "";
        }
        status.textContent = kind === "submit" ? "图片已准备好，正在发布…" : "正在提交，请稍候…";
        const receipt = await njAPI("leads", fields2);
        if (kind === "submit" && receipt.published === false) {
          status.textContent = "作品已保存，暂未公开。可以在个人中心查看状态。", button.textContent = "查看我的投稿", button.type = "button", button.disabled = false, form.dataset.submitting = "false", button.onclick = () => {
            closeModal(), location.hash = "#/profile";
          };
          return;
        }
        document.getElementById("dialogContent").innerHTML = `<div class="nj-receipt"><span>✓</span><h2 id="dialogTitle">${kind === "purchase" ? "购买预约已收到 · 尚未付款" : kind === "submit" ? "二创已发布，让大家来看看！" : "已经收到你的" + (kind === "join" ? "预约" : "需求") + "！"}</h2><p>${kind === "purchase" ? "这是一条购买预约，尚未付款、未锁定库存。团队将联系确认数量、运费、交期和具体订单。" : kind === "join" ? "群入口和活动发布后，团队会通过你留下的方式联系你。" : kind === "submit" ? "作品已直接展示到二创广场。你可以在个人中心查看、分享或删除，也可以到枣友会吧聊聊创作故事。" : "团队会根据你的信息联系沟通，制作与费用以确认后的方案为准。"}</p><code>${safeText(receipt.id)}</code><p>请保存编号，方便后续沟通。</p><button type="button" class="btn btn-hot" id="njReceiptClose">好，期待下一次共创 ↗</button></div>`;
        const receiptClose = document.getElementById("njReceiptClose");
        kind === "submit" && (receiptClose.textContent = "到二创广场查看"), receiptClose.onclick = () => {
          closeModal(), kind === "submit" && (njPublishedWorkId = receipt.id, njFilter = "members", location.hash === "#/explore" ? njOnRoute() : location.hash = "#/explore");
        };
      } catch (error) {
        status.dataset.error = "true", status.textContent = error.message || "提交暂未完成，请重试。已填写的内容会保留。", button.disabled = false, form.dataset.submitting = "false", artFile && (artFile.disabled = false, restoreArt.disabled = false);
      }
    }
  });
}
async function njJoin() {
  try {
    const config = await njConfig(), group = config.group || {};
    if (group.qr || group.url || group.wechat) {
      openModal(`<span class="dialog-tag">枣友会共创基地</span><h2 id="dialogTitle">欢迎加入，一起枣！</h2><p>按下方方式联系或加入。入群自愿，创作继续直接可用。</p>${group.qr ? `<img decoding="async" loading="lazy"  class="nj-group-qr" src="${safeText(group.qr)}" alt="站长发布的枣友会入群二维码">` : ""}${group.wechat ? `<p>管理员微信：<b>${safeText(group.wechat)}</b></p><button type="button" class="btn btn-outline" id="njCopyWechat">复制微信号</button>` : ""}${group.url ? `<a class="btn btn-hot" href="${safeText(group.url)}" target="_blank" rel="noopener noreferrer">打开入群链接 ↗</a>` : ""}`);
      const copy = document.getElementById("njCopyWechat");
      copy && (copy.onclick = () => navigator.clipboard.writeText(group.wechat).then(() => toast("微信号已复制")).catch(() => toast("请手动复制上方微信号")));
      return;
    }
  } catch {
  }
  await njOpenForm("join");
}
function njOnRoute() {
  njLoadArt();
  const count = document.getElementById("njSavedCount");
  count && (count.textContent = saved.length), location.hash === "#/explore" && (njRenderGallery(), clubRefresh().then(() => {
    if (!njPublishedWorkId || location.hash !== "#/explore" || njFilter !== "members") return;
    const card = document.querySelector(`[data-club-workid="${CSS.escape(njPublishedWorkId)}"]`);
    njPublishedWorkId = null, card && (card.tabIndex = -1, card.focus({ preventScroll: true }), card.scrollIntoView({ block: "center" }));
  }).catch(() => {
  })), location.hash === "#/community" && njConfig().then((config) => {
    if (config.activity?.title) {
      const heading = document.querySelector(".nj-campaign-copy h3");
      heading.textContent = config.activity.title;
    }
    config.activity?.description && (document.querySelector(".nj-campaign-copy p").textContent = config.activity.description);
  }).catch(() => {
  });
}
function setupCommunity() {
  document.querySelectorAll('a[href="#nj-delivery"]').forEach((link) => {
    link.href = "#/collaborate", link.dataset.njScroll = "nj-delivery";
  }), document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-nj-scroll]");
    link && (event.preventDefault(), document.getElementById(link.dataset.njScroll)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  });
  const picks = document.getElementById("njCommunityPicks");
  picks.innerHTML = ["raccoon-frog", "titan-frog", "tree-frog"].map((id) => {
    const c = charById(id);
    return njWorkCard({ ...c, title: c.name, official: true });
  }).join(""), document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-nj-action]");
    if (!button) return;
    const action = button.dataset.njAction;
    action === "join" ? njJoin() : njOpenForm(action);
  }), document.querySelectorAll("[data-nj-filter]").forEach((button) => button.addEventListener("click", () => {
    njFilter = button.dataset.njFilter, document.querySelectorAll("[data-nj-filter]").forEach((item) => item.classList.toggle("active", item === button)), njRenderGallery();
  })), njBindWorkButtons(), window.addEventListener("hashchange", njOnRoute), njOnRoute();
  const previous = updatePreview;
  updatePreview = function() {
    previous();
    const action = document.getElementById("njWantPhysical");
    action && (action.disabled = fusionBusy);
  }, clubInit(), nfInit();
}
let clubSeed = null, clubShopItems = [];
const clubStages = { gathering: "意向征集中", goal_met: "目标已达成 · 待打样评估", sampling: "正在打样", sampled: "实物签样完成", listed: "实物已上架", paused: "计划已暂停" }, clubMoney = (value) => value ? "¥" + Number(value).toLocaleString("zh-CN", { maximumFractionDigits: 2 }) : "价格待确认";
function clubFind(id) {
  return [clubSeed, ...njPublicWorks, ...clubShopItems, ...typeof nfProfileData < "u" ? nfProfileData?.supports || [] : []].find((item) => item?.id === id);
}
function clubImage(work) {
  return work.isSeed ? njArtwork("base") : work.image;
}
function clubAcceptGallery(data) {
  clubSeed = data.seed || null, njConfiguration && (njConfiguration.member = data.member), clubRenderMembership();
}
function clubRenderMembership() {
  const member = njConfiguration?.member;
  document.querySelectorAll("[data-club-membership]").forEach((element) => {
    element.innerHTML = `<div><strong class="club-member-name">${member ? "✳ " + safeText(member.nickname) + "，欢迎回到枣友会" : "✳ 加入枣友会，一起决定下一只实物"}</strong><small>${member ? "评分、点赞、想要与支持按此站内身份保存。" : "免费加入即可发布作品并参与互动。浏览和创作继续直接可用。"}</small></div><button type="button" class="btn btn-brown" data-club-action="join">${member ? "我的共创身份 ↗" : "免费加入枣友会 ↗"}</button>`;
  }), typeof nfNavProfile == "function" && nfNavProfile(), document.querySelectorAll('[data-nj-action="join"]').forEach((button) => {
    button.textContent = member ? "我的枣友会身份 ↗" : "免费加入枣友会 ↗";
  });
}
async function clubJoin(after) {
  try {
    await njConfig();
  } catch (error) {
    toast(error.message);
    return;
  }
  if (njConfiguration.member) {
    if (after) {
      after();
      return;
    }
    location.hash = "#/profile";
    return;
  }
  openModal('<span class="dialog-tag">FREE TO CREATE TOGETHER</span><h2 id="dialogTitle">加入枣友会，给脑洞一个身份。</h2><p>免费加入站内共创社群。使用一个公开昵称，参与作品共评与实物选款。</p><form id="clubJoinForm" class="nj-form"><div class="nj-field"><label for="clubNickname">公开的创作者昵称 *</label><input id="clubNickname" name="nickname" minlength="2" maxlength="30" required placeholder="给自己起个共创昵称"></div><label class="nj-consent"><input name="consent" type="checkbox" required><span>我同意友善交流、尊重作品权利；站内身份保存在本浏览器，用于记录我的互动和投稿。</span></label><button class="btn btn-hot" type="submit">免费加入，开始共创 ↗</button><p class="nj-form-status" id="clubJoinStatus" role="status"></p></form>'), document.getElementById("clubJoinForm").onsubmit = async (event) => {
    event.preventDefault();
    const form = event.target, button = form.querySelector("button"), status = document.getElementById("clubJoinStatus");
    button.disabled = true;
    try {
      await njConfig();
      const result = await njAPI("join", { nickname: form.nickname.value, consent: form.consent.checked });
      njConfiguration.member = result.member, clubRenderMembership(), closeModal(), toast("已加入站内枣友会，欢迎一起共创！"), after ? after() : location.hash === "#/explore" && await clubRefresh();
    } catch (error) {
      status.textContent = error.message, button.disabled = false;
    }
  };
}
async function clubRequireMember(after) {
  try {
    return await njConfig(), njConfiguration.member ? (after(), true) : (await clubJoin(after), false);
  } catch (error) {
    return toast(error.message), false;
  }
}
function clubCard(work) {
  const stats = work.stats, campaign = work.campaign, mine = work.mine || {}, title = work.title, price = clubMoney(campaign.estimatedPrice), stages = ["gathering", "goal_met", "sampling", "sampled", "listed"], step = Math.max(0, stages.indexOf(campaign.stage));
  return `<article class="nj-work-card club-work-card" data-club-workid="${work.id}"><div class="nj-work-image"><img decoding="async"  src="${safeText(clubImage(work))}" alt="${safeText(title)}" loading="lazy" decoding="async"><span class="nj-work-tag">${work.isSeed ? "官方共创原型" : "枣友会成员作品"}</span></div><div class="nj-work-body"><div class="club-card-meta"><span>创作者 · ${safeText(work.author)}</span><span class="club-score">${stats.ratingCount ? "★ " + stats.ratingAverage + " / 5" : "☆ 等你来评分"}</span></div><h3>${safeText(title)}</h3><p>${stats.ratingCount ? stats.ratingCount + " 位成员已评分" : "首个评分，从你的想法开始。"}</p><div class="club-votes"><button type="button" data-club-action="like" data-id="${work.id}" aria-pressed="${!!mine.liked}">${mine.liked ? "♥" : "♡"} 赞 ${stats.likes}</button><button type="button" data-club-action="want" data-id="${work.id}" aria-pressed="${!!mine.wanted}">✦ 想要 ${stats.wants}</button><button type="button" data-club-action="rate" data-id="${work.id}">★ ${mine.rating ? "我的 " + mine.rating + " 星" : "评分"}</button></div><div class="club-campaign"><div class="club-stage-line"><b>${clubStages[campaign.stage]}</b><span>${stats.supporters} / ${campaign.target} 人</span></div><progress class="club-progress" value="${Math.min(stats.supporters, campaign.target)}" max="${campaign.target}" aria-label="支持成员 ${stats.supporters} 人，目标 ${campaign.target} 人"></progress><div class="club-price-line"><span>拟制 ${safeText(campaign.size || "尺寸待打样确认")}</span><strong>${price}</strong></div><button type="button" class="btn ${mine.supported ? "btn-outline" : "btn-hot"} club-support" data-club-action="${campaign.stage === "listed" ? "purchase" : "support"}" data-id="${work.id}" ${campaign.stage === "paused" && !mine.supported ? "disabled" : ""}>${campaign.stage === "listed" ? "预约购买实物 ↗" : mine.supported ? "✓ 已支持 · 可撤回" : "支持成团，期待它变成实物 ↗"}</button>${campaign.stage === "listed" && mine.supported ? `<button class="club-withdraw" type="button" data-club-action="withdraw" data-id="${work.id}">撤回我的成团意向</button>` : ""}<p class="club-note">${campaign.stage === "listed" ? "实物样品已确认 · 购买预约暂不收款" : "未付款意向 · 每位成员计一次 · 达标后先评估打样"}</p></div><div class="club-card-actions"><button class="btn btn-outline" data-club-action="details" data-id="${work.id}">查看制作计划 ↗</button><button class="btn btn-outline" data-club-action="share" data-id="${work.id}">分享作品 ↗</button></div></div></article>`;
}
const clubOriginalCard = njWorkCard, clubExternalGroup = njJoin;
function clubRenderGallery() {
  if (njFilter === "mine") {
    clubRenderMine();
    return;
  }
  let works = [...clubSeed ? [clubSeed] : [], ...njPublicWorks], official = CHARACTERS.map((item) => ({ ...item, title: item.name, official: true }));
  njFilter === "supported" && (works = works.filter((item) => item.mine?.supported), official = []), njFilter === "members" && (works = works.filter((item) => !item.isSeed), official = []), njFilter === "official" && (works = works.filter((item) => item.isSeed)), njFilter === "campus" && (works = works.filter((item) => item.category === "campus"), official = official.filter((item) => item.id === "tree-frog")), njFilter === "crowd" && (works = works.filter((item) => item.campaign?.stage !== "listed" && item.campaign?.stage !== "paused"), official = []);
  const html = works.map(clubCard).join("") + official.map(clubOriginalCard).join("");
  document.getElementById("njGallery").innerHTML = html || `<div class="nj-empty"><b>${njFilter === "members" ? "等你的作品，来点亮这里。" : "这里正在等待新的共创。"}</b><p>成员自由发布二创，作品直接公开。点赞、评分和支持都来自真实站内互动。</p><button class="btn btn-hot" data-nj-action="submit">发布我的作品 ↗</button></div>`, document.querySelectorAll("[data-nj-filter]").forEach((button) => button.classList.toggle("active", button.dataset.njFilter === njFilter));
}
njRenderGallery = clubRenderGallery, njJoin = clubJoin;
async function clubRefresh() {
  const data = await njAPI("gallery");
  return njPublicWorks = (data.items || []).map((item) => ({ ...item, official: false })), clubAcceptGallery(data), location.hash === "#/explore" && clubRenderGallery(), data;
}
function clubUpdate(work) {
  work.isSeed ? clubSeed = work : njPublicWorks = njPublicWorks.map((item) => item.id === work.id ? { ...work, official: false } : item), location.hash === "#/explore" ? clubRenderGallery() : location.hash === "#/profile" && nfRenderProfile();
}
async function clubMutate(work, action, data) {
  const buttons = [...document.querySelectorAll(`[data-club-workid="${work.id}"] button`)];
  buttons.forEach((button) => button.disabled = true);
  try {
    await njConfig();
    const result = await njAPI("interact", { id: work.id, action, ...data });
    return clubUpdate(result.work), true;
  } catch (error) {
    return toast(error.message), false;
  } finally {
    buttons.forEach((button) => button.disabled = false);
  }
}
function clubRate(work) {
  openModal(`<span class="dialog-tag">MEMBER REVIEW / 成员评分</span><h2 id="dialogTitle">你给「${safeText(work.title)}」几颗星？</h2><p>这是成员的趣味评价。每位成员一份评分，可以修改。</p><form id="clubRateForm"><div class="club-rating-options">${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="rating" value="${n}" ${(work.mine?.rating || 3) === n ? "checked" : ""}>${n} ★</label>`).join("")}</div><button class="btn btn-hot" type="submit">保存我的评分</button></form>`), document.getElementById("clubRateForm").onsubmit = async (event) => {
    event.preventDefault();
    const button = event.target.querySelector("button");
    button.disabled = true, await clubMutate(work, "rate", { rating: Number(new FormData(event.target).get("rating")) }) ? (closeModal(), toast("评分已保存，可以随时修改")) : button.disabled = false;
  };
}
async function clubSupport(work) {
  if (work.mine?.supported) {
    await clubMutate(work, "support", { value: false }) && toast("已撤回本次成团意向，没有产生付款或退款");
    return;
  }
  openModal(`<span class="dialog-tag">MAKE IT REAL / 意向成团</span><h2 id="dialogTitle">一起，让它变成实物。</h2><img decoding="async" loading="lazy"  class="club-dialog-art" src="${safeText(clubImage(work))}" alt="${safeText(work.title)}"><div class="club-dialog-meta"><b>${safeText(work.title)}</b><span>${work.stats.supporters} / ${work.campaign.target} 位成员</span><span>${clubMoney(work.campaign.estimatedPrice)}</span></div><div class="club-status-note">支持登记暂不收款，可随时撤回。人数达标后进入打样评估；工艺、样品、售价与作者权益确认后，再上架购买预约。</div><form id="clubSupportForm" class="nj-form"><div class="nj-field"><label for="clubQuantity">如果制作，你希望要几件？</label><input id="clubQuantity" name="quantity" type="number" min="1" max="10" value="1" required></div><label class="nj-consent"><input type="checkbox" name="consent" required><span>我理解这是未付款的制作意向，未锁定价格或交期，可撤回；具体订单另行确认。</span></label><button class="btn btn-hot" type="submit">确认支持 · 暂不付款</button></form>`), document.getElementById("clubSupportForm").onsubmit = async (event) => {
    event.preventDefault();
    const button = event.target.querySelector("button");
    button.disabled = true, await clubMutate(work, "support", { value: true, quantity: Number(event.target.quantity.value), intentConsent: event.target.consent.checked }) ? (closeModal(), toast("支持已记录，达标后将进入打样评估")) : button.disabled = false;
  };
}
function clubDetails(work) {
  const campaign = work.campaign, order = ["gathering", "goal_met", "sampling", "sampled", "listed"], step = Math.max(0, order.indexOf(campaign.stage));
  openModal(`<span class="dialog-tag">CREATION TO PRODUCT / 共创进度</span><h2 id="dialogTitle">${safeText(work.title)}</h2><img decoding="async" loading="lazy"  class="club-dialog-art" src="${safeText(campaign.sampleImage || clubImage(work))}" alt="${campaign.sampleImage ? "已确认实物样品" : "角色创意图"}"><p>${campaign.sampleImage ? "实物样品照片" : "当前为创意图，实物效果待打样确认"}</p><div class="club-journey">${["征集意向", "目标达成", "实物打样", "签样确认", "正式上架"].map((label, index) => `<span class="${index <= step ? "is-done" : ""}">${label}</span>`).join("")}</div><p class="club-target-text">${clubStages[campaign.stage]} · ${work.stats.supporters} / ${campaign.target} 位支持成员</p><p>材质：${safeText(campaign.material || "待确认")}<br>尺寸：${safeText(campaign.size || "待确认")}<br>价格：${clubMoney(campaign.estimatedPrice)}<br>交付：${safeText(campaign.timeline || "样品与数量确定后沟通")}</p><p class="nj-form-note">创作者：${safeText(work.author)}</p><p class="nj-form-note">公开投稿只用于授权范围内的展示与共创；实物开发、销售授权和收益安排由平台与作者另行确认。</p>${work.mine?.supported ? `<button class="btn btn-outline" type="button" data-club-action="withdraw" data-id="${work.id}">撤回我的成团意向</button>` : ""}`);
}
async function clubRenderMine() {
  const grid = document.getElementById("njGallery");
  try {
    if (await njConfig(), !njConfiguration.member) {
      grid.innerHTML = '<div class="nj-empty"><b>给你的作品，一个共创身份。</b><p>免费加入枣友会，即可查看此浏览器身份下的作品与公开状态。</p><button class="btn btn-hot" data-club-action="join">免费加入枣友会 ↗</button></div>';
      return;
    }
    const data = await njAPI("mine");
    if (njFilter !== "mine" || location.hash !== "#/explore") return;
    grid.innerHTML = data.items.length ? data.items.map((work) => `<article class="nj-work-card"><div class="nj-work-image"><img decoding="async"  src="${safeText(work.image)}" alt="${safeText(work.title)}" loading="lazy"><span class="club-own-badge">${work.published ? "已公开 · 可参与共评" : "已下架 · 仅自己可见"}</span></div><div class="nj-work-body"><h3>${safeText(work.title)}</h3><p>${safeText(work.id)}</p><p class="club-pending">${work.published ? "你的作品已进入共创社群，成员可以评分、点赞、想要和支持成团。" : "作品已下架；可以在个人中心管理或删除。"}</p></div></article>`).join("") : '<div class="nj-empty"><b>你的第一只共创奶蛙，准备好了吗？</b><p>创作、上传并自愿发布后，在这里查看发布状态。</p><a class="btn btn-hot" href="#/create">去创作 ↗</a></div>';
  } catch (error) {
    grid.innerHTML = '<div class="nj-empty"><p>' + safeText(error.message) + "</p></div>";
  }
}
async function clubRenderShop() {
  const grid = document.getElementById("clubShopGrid");
  try {
    clubShopItems = (await njAPI("store")).items || [], grid.innerHTML = clubShopItems.length ? clubShopItems.map((work) => `<article class="nj-work-card"><div class="nj-work-image"><img decoding="async"  src="${safeText(work.campaign.sampleImage)}" alt="${safeText(work.title)}实物样品" loading="lazy"><span class="nj-work-tag">实物样品 · 已确认上架</span></div><div class="nj-work-body"><div class="club-card-meta"><span>创作者 · ${safeText(work.author)}</span><span>枣友会共创款</span></div><h3>${safeText(work.title)}</h3><p class="club-shop-description">${safeText(work.campaign.material)} · ${safeText(work.campaign.size)}<br>${safeText(work.campaign.timeline || "交期与运费另行确认")}</p><p class="club-shop-price">${clubMoney(work.campaign.estimatedPrice)} <small>/ 件</small></p><button type="button" class="btn btn-hot club-support" data-club-action="purchase" data-id="${work.id}">预约购买 ↗</button><p class="club-note">当前不在线收款，确认具体订单后再沟通付款。</p></div></article>`).join("") : '<div class="nj-empty"><b>第一只实物，正在等大家一起选出来。</b><p>目前还没有完成实物签样并上架的商品。先去共创社群，支持你期待的那一只。</p><a class="btn btn-hot" href="#/explore">去支持共创 ↗</a></div>';
  } catch (error) {
    grid.innerHTML = '<div class="nj-empty"><p>' + safeText(error.message) + "</p></div>";
  }
}
function clubInit() {
  document.querySelectorAll("[data-club-membership]").forEach((element) => element.classList.add("club-member-bar")), clubRenderMembership(), njConfig().then(clubRenderMembership).catch(() => {
  }), document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-club-action]");
    if (!button) return;
    const action = button.dataset.clubAction;
    if (action === "join") {
      clubJoin();
      return;
    }
    const work = clubFind(button.dataset.id);
    if (work) {
      if (action === "details") {
        clubDetails(work);
        return;
      }
      if (action === "share") {
        const link = location.origin + location.pathname + "?clubWork=" + encodeURIComponent(work.id) + "#/explore";
        navigator.clipboard.writeText(link).then(() => toast("作品链接已复制")).catch(() => toast("暂时无法复制，请使用浏览器分享"));
        return;
      }
      if (action === "purchase") {
        njOpenForm("purchase", { ...work, image: work.campaign.sampleImage });
        return;
      }
      clubRequireMember(() => {
        action === "rate" ? clubRate(work) : action === "withdraw" ? clubMutate(work, "support", { value: false }).then((ok) => {
          ok && (closeModal(), toast("已撤回成团意向，没有产生付款或退款"));
        }) : action === "support" ? clubSupport(work) : clubMutate(work, action, { value: action === "like" ? !work.mine.liked : !work.mine.wanted });
      });
    }
  });
  const route = () => {
    clubRenderMembership(), location.hash === "#/shop" && clubRenderShop();
  };
  window.addEventListener("hashchange", route), route();
  const workId = new URLSearchParams(location.search).get("clubWork");
  workId && njAPI("work?id=" + encodeURIComponent(workId)).then(async (data) => {
    const work = data.work;
    if (location.hash === "#/print") {
      const image = work.image || njArtwork("base");
      showFusionResult(image, "imported"), document.getElementById("customName").value = work.title, luxShowReference({ image, name: work.title });
    } else clubDetails(work);
  }).catch((error) => toast(error.message));
}
let nfCategory = "all", nfSort = "new", nfQuery = "", nfShowBots = true, nfThreads = [], nfProfileTab = "works", nfProfileData = null, nfCurrentTopic = null, nfLoadSequence = 0;
const nfCategories = { chat: "枣友闲聊", showcase: "二创分享", printing: "3D 打印", ideas: "脑洞提案" };
function nfAvatar(author) {
  return author?.avatar || njArtwork(author?.avatarPreset || "base");
}
function nfDate(value) {
  return new Date(value).toLocaleDateString("zh-CN", { month: "numeric", day: "numeric" }) + " " + new Date(value).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
}
function nfAuthorLine(author, isBot, createdAt) {
  return `<div class="nf-author-line"><img decoding="async"  class="nf-avatar" src="${safeText(nfAvatar(author))}" alt="${safeText(author.nickname)}的头像" loading="lazy"><span class="nf-author-name">${safeText(author.nickname)}</span>${isBot ? '<span class="nf-bot-label">机器人 · 示例</span>' : ""}<time class="nf-time" datetime="${safeText(createdAt)}">${nfDate(createdAt)}</time></div>`;
}
function nfNavProfile() {
  const button = document.getElementById("quickCollection"), member = njConfiguration?.member;
  if (!button) return;
  button.setAttribute("aria-label", member ? member.nickname + "的个人主页" : "打开个人主页"), button.title = "个人主页", button.querySelector("img").src = nfAvatar(member || { avatarPreset: "base" });
  const title = document.getElementById("nfWelcomeTitle"), text = document.getElementById("nfWelcomeText");
  title && (title.textContent = member ? member.nickname + "，今天聊点什么？" : "枣友会，给你留个位。"), text && (text.textContent = member ? "发帖、回帖、晒二创。在这里，给每个脑洞找个同伴。" : "免费加入，发帖、回帖，也让大家看见你的二创。");
}
function nfThreadCard(thread) {
  return `<article class="nf-thread-card" data-forum-thread="${thread.id}">${nfAuthorLine(thread.author, thread.isBot, thread.createdAt)}<button class="nf-thread-title" data-forum-open="${thread.id}">${safeText(thread.title)}</button><p class="nf-excerpt">${safeText(thread.excerpt)}</p>${thread.work ? nfLinkedWork(thread.work) : ""}<div class="nf-thread-foot"><span class="nf-category-tag">${nfCategories[thread.category]}</span><button data-forum-open="${thread.id}">◌ ${thread.replyCount} 条成员回复</button><button data-forum-like="${thread.id}" aria-pressed="${!!thread.liked}">${thread.liked ? "♥" : "♡"} ${thread.likes}</button>${thread.demoReplyCount ? `<span>${thread.demoReplyCount} 条机器人示例回复</span>` : ""}</div></article>`;
}
function nfLinkedWork(work) {
  return `<button class="nf-link-work" data-forum-work="${safeText(work.id)}"><img decoding="async"  src="${safeText(work.image)}" alt="${safeText(work.title)}" loading="lazy"><span>${safeText(work.title)}<small>关联二创 · 查看作品与成团进度 ↗</small></span></button>`;
}
async function nfLoadForum() {
  const sequence = ++nfLoadSequence, feed = document.getElementById("nfFeed"), status = document.getElementById("nfFeedStatus");
  if (feed) {
    status.textContent = "正在看看枣友们聊了什么…";
    try {
      const data = await njAPI("forum?" + new URLSearchParams({ category: nfCategory, sort: nfSort, q: nfQuery }));
      if (sequence !== nfLoadSequence) return;
      nfThreads = data.items, nfRenderFeed();
    } catch (error) {
      if (sequence !== nfLoadSequence) return;
      status.textContent = error.message, feed.innerHTML = '<div class="nf-empty"><h3>讨论暂时没连接上。</h3><p>稍后再试，或者先去枣个新角色。</p><button class="btn btn-outline" data-forum-action="refresh">重新加载</button></div>';
    }
  }
}
function nfRenderFeed() {
  const visible = nfThreads.filter((thread) => nfShowBots || !thread.isBot), real = nfThreads.filter((thread) => !thread.isBot);
  document.getElementById("nfFeedStatus").textContent = `${real.length} 个成员话题${nfShowBots ? " · 机器人示例已标记" : ""} · 发帖后直接展示`, document.getElementById("nfFeed").innerHTML = visible.length ? visible.map(nfThreadCard).join("") : '<div class="nf-empty"><h3>这个话题，等你先开口。</h3><p>可以聊一个新角色，也可以留下一点天马行空的想法。</p><button class="btn btn-hot" data-forum-action="compose">发起第一帖 ↗</button></div>', document.querySelectorAll("[data-forum-category]").forEach((button) => button.classList.toggle("active", button.dataset.forumCategory === nfCategory)), document.querySelectorAll("[data-forum-sort]").forEach((button) => button.classList.toggle("active", button.dataset.forumSort === nfSort));
}
async function nfCompose() {
  await clubRequireMember(async () => {
    openModal('<span class="dialog-tag">START A CONVERSATION / 枣友会发帖</span><h2 id="dialogTitle">给你的脑洞，开一帖。</h2><p>和枣友们自由讨论，发出后直接展示。</p><form id="nfComposeForm" class="nj-form"><div class="nj-field"><label for="nfTitle">标题 *</label><input id="nfTitle" name="title" minlength="4" maxlength="80" required placeholder="例如：想做一只陪我赶作业的奶蛙"></div><div class="nj-field"><label for="nfCategory">讨论分区</label><select id="nfCategory" name="category">' + Object.entries(nfCategories).map(([key, label]) => '<option value="' + key + '">' + label + "</option>").join("") + '</select></div><div class="nj-field"><label for="nfBody">说点什么 *</label><textarea id="nfBody" name="body" minlength="5" maxlength="3000" required placeholder="分享你的想法、作品故事，或者想问枣友的问题…"></textarea></div><div class="nj-field"><label for="nfWork">关联我的二创（选填）</label><select id="nfWork" name="workId"><option value="">不关联作品</option></select></div><p class="nj-form-note">昵称随帖子公开。请友善交流，分享有权使用的内容。</p><button type="submit" class="btn btn-hot">发布讨论 ↗</button><p id="nfComposeStatus" class="nf-form-status" role="status"></p></form>');
    const form = document.getElementById("nfComposeForm");
    nfCategory !== "all" && (form.elements.category.value = nfCategory), njAPI("mine").then((data) => {
      document.getElementById("nfWork") && (form.elements.workId.innerHTML = '<option value="">不关联作品</option>' + data.items.filter((work) => work.published).map((work) => `<option value="${work.id}">${safeText(work.title)}</option>`).join(""));
    }).catch(() => {
    }), form.onsubmit = async (event) => {
      event.preventDefault();
      const button = form.querySelector("button[type=submit]"), status = document.getElementById("nfComposeStatus");
      button.disabled = true, status.textContent = "正在发布…";
      try {
        await njConfig();
        const data = Object.fromEntries(new FormData(form));
        data.requestId = form.dataset.requestId ||= crypto.randomUUID();
        const receipt = await njAPI("thread", data);
        closeModal(), toast("帖子已发布，和枣友们聊起来吧！"), nfOpenThread(receipt.id);
      } catch (error) {
        status.textContent = error.message, button.disabled = false;
      }
    };
  });
}
function nfOpenThread(id) {
  const url = new URL(location.href);
  url.searchParams.set("topic", id), url.hash = "#/topic", history.pushState({}, "", url), window.dispatchEvent(new HashChangeEvent("hashchange")), window.scrollTo(0, 0);
}
function nfReplyCard(reply, threadId) {
  return `<article class="nf-reply ${reply.isBot ? "nf-reply-demo" : ""}">${nfAuthorLine(reply.author, reply.isBot, reply.createdAt)}<p class="nf-topic-body">${safeText(reply.body)}</p>${reply.mine ? `<button class="nf-reply-delete" data-forum-delete-reply="${reply.id}" data-thread="${threadId}">删除我的回复</button>` : ""}</article>`;
}
async function nfRenderTopic() {
  const root = document.getElementById("nfTopic"), id = new URLSearchParams(location.search).get("topic");
  if (!id) {
    root.innerHTML = '<div class="nf-empty"><h3>先选择一条讨论吧。</h3><a class="btn btn-hot" href="#/community">去枣友会吧 ↗</a></div>';
    return;
  }
  try {
    const data = await njAPI("thread?id=" + encodeURIComponent(id));
    if (location.hash !== "#/topic") return;
    nfCurrentTopic = data.thread;
    const thread = data.thread;
    root.innerHTML = `<article class="nf-topic-card">${nfAuthorLine(thread.author, thread.isBot, thread.createdAt)}<h1 class="nf-topic-title">${safeText(thread.title)}</h1><span class="nf-category-tag">${nfCategories[thread.category]}</span><p class="nf-topic-body">${safeText(thread.body)}</p>${thread.work ? nfLinkedWork(thread.work) : ""}<div class="nf-topic-actions"><button class="btn btn-outline" data-forum-like="${thread.id}" aria-pressed="${thread.liked}">${thread.liked ? "♥" : "♡"} 赞 ${thread.likes}</button><button class="btn btn-outline" data-forum-action="share-topic">分享讨论 ↗</button>${thread.mine ? `<button class="btn btn-outline" data-forum-delete-thread="${thread.id}">删除我的帖子</button>` : ""}</div></article><div class="nf-discussion-heading"><h3>楼下接着聊</h3><small>${data.replies.length} 条成员回复${data.demoReplies.length ? " · " + data.demoReplies.length + " 条机器人示例" : ""}</small></div><div id="nfReplies">${[...data.demoReplies, ...data.replies].map((reply) => nfReplyCard(reply, thread.id)).join("") || '<div class="nf-empty"><p>沙发还空着，来聊第一句。</p></div>'}</div><form id="nfReplyForm" class="nf-reply-form"><label for="nfReplyText"><b>我也说两句</b></label><p class="nf-form-status">${njConfiguration?.member ? "以「" + safeText(njConfiguration.member.nickname) + "」的身份回复" : "写下你的想法，免费加入枣友会后即可发送。"}</p><textarea id="nfReplyText" name="body" maxlength="1500" required placeholder="接住这个脑洞，说说你的想法…"></textarea><button type="submit" class="btn btn-hot">发布回复 ↗</button><p id="nfReplyStatus" class="nf-form-status" role="status"></p></form>`, document.getElementById("nfReplyForm").onsubmit = (event) => {
      event.preventDefault();
      const form = event.target;
      clubRequireMember(async () => {
        const button = form.querySelector("button"), status = document.getElementById("nfReplyStatus");
        button.disabled = true, status.textContent = "正在发送…";
        try {
          await njConfig(), await njAPI("reply", { threadId: thread.id, body: form.elements.body.value, requestId: form.dataset.requestId ||= crypto.randomUUID() }), await nfRenderTopic(), toast("回复已发布"), document.getElementById("nfReplyForm").scrollIntoView({ block: "end", behavior: "smooth" });
        } catch (error) {
          status.textContent = error.message, button.disabled = false;
        }
      });
    };
  } catch (error) {
    root.innerHTML = '<div class="nf-empty"><h3>' + safeText(error.message) + '</h3><a class="btn btn-outline" href="#/community">回讨论区</a></div>';
  }
}
async function nfLike(id) {
  await clubRequireMember(async () => {
    const thread = location.hash === "#/topic" ? nfCurrentTopic : nfThreads.find((item) => item.id === id) || nfProfileData?.posts.find((item) => item.id === id);
    if (!thread) return;
    const buttons = [...document.querySelectorAll('[data-forum-like="' + id + '"]')];
    buttons.forEach((button) => button.disabled = true);
    try {
      await njConfig();
      const result = await njAPI("forum-like", { id, value: !thread.liked });
      nfThreads = nfThreads.map((item) => item.id === id ? result.thread : item), location.hash === "#/topic" ? await nfRenderTopic() : location.hash === "#/profile" ? await nfRenderProfile() : nfRenderFeed();
    } catch (error) {
      toast(error.message);
    } finally {
      buttons.forEach((button) => button.disabled = false);
    }
  });
}
async function nfRenderProfile() { renderIslandProfile(); }

function nfRenderProfileTab() {
  if (!nfProfileData) return;
  const root = document.getElementById("nfProfileContent"), { works, posts, supports } = nfProfileData;
  document.querySelectorAll(".nf-profile-tabs [data-profile-tab]").forEach((button) => button.classList.toggle("active", button.dataset.profileTab === nfProfileTab)), nfProfileTab === "works" ? root.innerHTML = works.length ? '<div class="nj-gallery">' + works.map((work) => `<article class="nj-work-card"><div class="nj-work-image"><img decoding="async"  src="${safeText(work.image)}" alt="${safeText(work.title)}" loading="lazy"><span class="nj-work-tag">${work.published ? "已公开发布" : "已下架 · 仅自己可见"}</span></div><div class="nj-work-body"><h3>${safeText(work.title)}</h3><p>${new Date(work.createdAt).toLocaleDateString("zh-CN")}</p><div class="nf-own-actions">${work.published ? `<button class="btn btn-outline" data-forum-work="${work.id}">查看作品 ↗</button>` : ""}<button class="nf-delete-work" data-profile-delete-work="${work.id}">删除作品</button></div></div></article>`).join("") + "</div>" : '<div class="nf-empty"><h3>你的第一只奶蛙，还在等一个脑洞。</h3><p>创作后点击发布，作品就会进入二创广场。</p><a class="btn btn-hot" href="#/create">去枣个角色 ↗</a></div>' : nfProfileTab === "posts" ? root.innerHTML = posts.length ? '<div class="nf-feed">' + posts.map(nfThreadCard).join("") + "</div>" : '<div class="nf-empty"><h3>来枣友会，聊第一句。</h3><p>晒一晒你的新作品，或者给大家出一道脑洞题。</p><button class="btn btn-hot" data-forum-action="compose">发起讨论 ↗</button></div>' : nfProfileTab === "supports" ? root.innerHTML = supports.length ? '<div class="nj-gallery">' + supports.map(clubCard).join("") + "</div>" : '<div class="nf-empty"><h3>你想拿在手里的，是哪一只？</h3><p>支持是可以撤回的未付款意向。</p><a class="btn btn-hot" href="#/explore">去支持一只奶蛙 ↗</a></div>' : root.innerHTML = '<div class="nf-empty"><h3>你收藏了 ' + saved.length + ' 只灵感。</h3><p>收藏保存在本机浏览器，可以随时回看。</p><a class="btn btn-hot" href="#/collection">打开我的收藏 ↗</a></div>';
}
function nfEditProfile() {
  const member = njConfiguration.member;
  let chosen = member.avatarPreset || "base", avatar = member.avatar || "";
  openModal(`<span class="dialog-tag">MY CREATOR PROFILE</span><h2 id="dialogTitle">让大家认识你。</h2><form id="nfProfileForm" class="nj-form"><img decoding="async" loading="lazy"  id="nfAvatarPreview" class="nf-profile-preview" src="${safeText(nfAvatar(member))}" alt="头像预览"><span class="nj-form-note">选一位岛民作为头像，或上传自己的图片。</span><div class="nf-avatar-picker">${CHARACTERS.map((character) => character.id).map((id) => `<button type="button" data-profile-avatar="${id}" class="${chosen === id && !avatar ? "active" : ""}" aria-label="选择${id}头像"><img decoding="async" loading="lazy"  src="${safeText(njArtwork(id))}" alt="枣物岛头像"></button>`).join("")}</div><div class="nj-field"><label for="nfAvatarFile">上传头像（选填）</label><input id="nfAvatarFile" type="file" accept="image/png,image/jpeg,image/webp"></div><div class="nj-field"><label for="nfNickname">公开昵称 *</label><input id="nfNickname" name="nickname" required minlength="2" maxlength="30" value="${safeText(member.nickname)}"></div><div class="nj-field"><label for="nfBio">一句话介绍</label><textarea id="nfBio" name="bio" maxlength="160" placeholder="你喜欢怎样的奶蛙？">${safeText(member.bio || "")}</textarea></div><button class="btn btn-hot" type="submit">保存个人资料</button><p id="nfProfileStatus" class="nf-form-status" role="status"></p></form>`), document.querySelectorAll("[data-profile-avatar]").forEach((button) => button.onclick = () => {
    chosen = button.dataset.profileAvatar, avatar = "", document.getElementById("nfAvatarFile").value = "", document.getElementById("nfAvatarPreview").src = njArtwork(chosen), document.querySelectorAll("[data-profile-avatar]").forEach((item) => item.classList.toggle("active", item === button));
  });
  const fileInput = document.getElementById("nfAvatarFile");
  fileInput.onchange = async () => {
    const file = fileInput.files[0];
    if (file) try {
      avatar = await compressImageData(await toDataURI(file), 160, 0.82), document.getElementById("nfAvatarPreview").src = avatar, document.querySelectorAll("[data-profile-avatar]").forEach((button) => button.classList.remove("active"));
    } catch {
      toast("头像图片无法读取，请换一张");
    }
  }, document.getElementById("nfProfileForm").onsubmit = async (event) => {
    event.preventDefault();
    const form = event.target, button = form.querySelector("button[type=submit]"), status = document.getElementById("nfProfileStatus");
    button.disabled = true, status.textContent = "正在保存…";
    try {
      await njConfig();
      const result = await njAPI("profile", { nickname: form.elements.nickname.value, bio: form.elements.bio.value, avatar, avatarPreset: chosen, ...form.elements.birthday ? { birthday: form.elements.birthday.value, city: form.elements.city.value, frogTitle: form.elements.frogTitle.value, interests: [...form.querySelectorAll('input[name="interests"]:checked')].map((input) => input.value) } : {} });
      njConfiguration.member = result.member, clubRenderMembership(), nfNavProfile(), closeModal(), await nfRenderProfile(), toast("个人资料已更新");
    } catch (error) {
      status.textContent = error.message, button.disabled = false;
    }
  };
}
async function nfDeleteWork(id) {
  if (confirm("删除这只二创？公开展示和关联图片将被移除。")) try {
    await njConfig(), await njAPI("my-work", { id }), toast("作品已删除"), await nfRenderProfile();
  } catch (error) {
    toast(error.message);
  }
}
function nfInit() {
  const avatar = document.getElementById("quickCollection");
  avatar.onclick = () => location.hash = "#/profile", nfNavProfile(), document.addEventListener("click", (event) => {
    const opener = event.target.closest("[data-forum-open]");
    if (opener) {
      nfOpenThread(opener.dataset.forumOpen);
      return;
    }
    const like = event.target.closest("[data-forum-like]");
    if (like) {
      nfLike(like.dataset.forumLike);
      return;
    }
    const category = event.target.closest("[data-forum-category]");
    if (category) {
      nfCategory = category.dataset.forumCategory, nfLoadForum();
      return;
    }
    const sort = event.target.closest("[data-forum-sort]");
    if (sort) {
      nfSort = sort.dataset.forumSort, nfLoadForum();
      return;
    }
    const work = event.target.closest("[data-forum-work]");
    if (work) {
      njAPI("work?id=" + encodeURIComponent(work.dataset.forumWork)).then((data) => clubDetails(data.work)).catch((error) => toast(error.message));
      return;
    }
    const tab = event.target.closest("[data-profile-tab]");
    if (tab) {
      nfProfileTab = tab.dataset.profileTab, nfRenderProfileTab();
      return;
    }
    const removeWork = event.target.closest("[data-profile-delete-work]");
    if (removeWork) {
      nfDeleteWork(removeWork.dataset.profileDeleteWork);
      return;
    }
    const removeThread = event.target.closest("[data-forum-delete-thread]");
    if (removeThread) {
      confirm("删除你发布的这条讨论？") && njAPI("thread-delete", { id: removeThread.dataset.forumDeleteThread }).then(() => {
        location.hash = "#/community", toast("帖子已删除");
      }).catch((error) => toast(error.message));
      return;
    }
    const removeReply = event.target.closest("[data-forum-delete-reply]");
    if (removeReply) {
      confirm("删除这条回复？") && njAPI("reply-delete", { id: removeReply.dataset.forumDeleteReply, threadId: removeReply.dataset.thread }).then(nfRenderTopic).catch((error) => toast(error.message));
      return;
    }
    const action = event.target.closest("[data-forum-action]")?.dataset.forumAction;
    if (action === "compose") nfCompose();
    else if (action === "profile") location.hash = "#/profile";
    else if (action === "profile-join") clubRequireMember(nfRenderProfile);
    else if (action === "edit-profile") nfEditProfile();
    else if (action === "profile-refresh") nfRenderProfile();
    else if (action === "refresh") nfLoadForum();
    else if (action === "external-group") clubExternalGroup();
    else if (action === "about") {
      const about = document.getElementById("njClubAbout");
      about.hidden = !about.hidden, about.hidden || (njLoadArt(), about.scrollIntoView({ behavior: "smooth" }));
    } else action === "share-topic" && navigator.clipboard.writeText(location.href).then(() => toast("讨论链接已复制")).catch(() => toast("请使用浏览器分享当前链接"));
  }), document.getElementById("nfSearchForm").onsubmit = (event) => {
    event.preventDefault(), nfQuery = event.target.elements.q.value, nfLoadForum();
  }, document.getElementById("nfShowBots").onchange = (event) => {
    nfShowBots = event.target.checked, nfRenderFeed();
  };
  const route = () => {
    nfNavProfile(), location.hash === "#/community" && nfLoadForum(), location.hash === "#/profile" && nfRenderProfile(), location.hash === "#/topic" && njConfig().then(nfRenderTopic).catch(() => nfRenderTopic());
  };
  window.addEventListener("hashchange", route), route();
}
let uxReady = false, uxUploadBusy = false, uxImportedModelBusy = false, uxResultSettings = "", uxGenerationStarted = 0, uxGenerationTimer = 0;
const uxSettings = (dimensions = fusionDimensions()) => JSON.stringify({ mix, vibe, gear, dimensions });
function uxUploadMessage(message, error = false) {
  const status = $("#referenceUploadStatus");
  status.textContent = message, status.dataset.error = String(error), status.hidden = !message;
}
async function uxLoadReference(file) {
  if (!file || fusionBusy || uxUploadBusy || fusionPendingJob()) return;
  if (!(file.type ? /^image\/(png|jpeg|webp)$/i.test(file.type) : /\.(png|jpe?g|webp)$/i.test(file.name))) {
    uxUploadMessage("请选择 JPG、PNG 或 WEBP 图片。原来的参考图已保留。", true), $("#referenceUpload").value = "";
    return;
  }
  if (file.size > 12 * 1024 * 1024) {
    uxUploadMessage("这张图片超过 12MB，请压缩后重试。原来的参考图已保留。", true), $("#referenceUpload").value = "";
    return;
  }
  uxUploadBusy = true, uxUploadMessage("正在读取参考图…"), uxSync();
  try {
    const data = await optimizeUpload(file);
    islandPickedSubject = false, customUpload = { name: file.name.slice(0, 100), data }, fusionImage = null, fusionKind = "none", uxResultSettings = "", $("#customName").value = "", $("#customName").placeholder = "我的专属角色", updatePreview(), uxUploadMessage("参考图已就绪。调整设定后，点击「生成角色二创图」。");
  } catch {
    uxUploadMessage("无法读取这张图片。请重新导出为 JPG、PNG 或 WEBP 后重试，原来的参考图已保留。", true);
  } finally {
    uxUploadBusy = false, $("#referenceUpload").value = "", uxSync();
  }
}
function uxSync() { islandSyncCreator(); }
function uxWaitTime() {
  if (!fusionBusy || !uxGenerationStarted) return;
  const el = $("#uxGenerationTime");
  el.hidden = false, el.textContent = "已等待 " + Math.floor((Date.now() - uxGenerationStarted) / 1e3) + " 秒 · 图片完成后会自动出现，请勿重复提交。";
}
function uxSyncModel() {
  if (!uxReady) return;
  const ready = !!window.NaiwaModel?.ready, busy = modelBusy || uxImportedModelBusy, downloadable = !!generatedModel?.glb, retexture = !!(generatedModel?.glbAssetId && generatedModel.referenceImage);
  $("#start3DFromPrint").textContent = busy ? "模型处理中…" : "✳ 生成 3D 模型", $("#start3DFromPrint").disabled = busy || fusionBusy || !fusionImage && !!customUpload, $("#retextureModel").textContent = "✦ 按参考图重新上色", $("#retextureModel").disabled = busy || !retexture, $("#exportModelBtn").disabled = busy || !ready && !downloadable, $("#modelExportFormat").disabled = busy || !ready && !downloadable, $$(".model-view-tool,[data-adventure-model]").forEach((button) => button.disabled = busy || !ready);
  const label = $("#modelUpload").closest("label");
  label.tabIndex = busy ? -1 : 0, label.setAttribute("aria-disabled", String(busy)), $("#modelUpload").disabled = busy, $("#uxModelActionNote").textContent = busy ? "正在处理模型，完成后会恢复操作。" : ready ? retexture ? "模型已就绪，可重新上色或导出。" : "模型已载入，可导出和调整视角。重新上色需使用本站生成、带参考图的云端模型。" : downloadable ? "模型文件已生成。可先下载，或点击任务中的「重新载入模型」恢复预览。" : "先生成或导入模型，导出与视角工具才会开放。重新上色用于本站生成的模型。";
}
function setupUserExperience() {
  if (uxReady) return;
  uxReady = true;
  const previousPreview = updatePreview;
  updatePreview = function() {
    previousPreview(), uxSync();
  };
  const previousResult = showFusionResult;
  showFusionResult = function(source, kind, settings = uxSettings()) {
    uxResultSettings = settings, $("#fusionHelper").dataset.error = "false", previousResult(source, kind);
  };
  const previousChoice = selectCharacter;
  selectCharacter = function(id) {
    uxResultSettings = "", uxUploadMessage(""), $("#fusionHelper").dataset.error = "false", previousChoice(id);
  };
  const previousBusy = luxBusy;
  luxBusy = function(value) {
    previousBusy(value), uxSync();
  };
  const previousImport = setupModelViewer;
  setupModelViewer = async function(...args) {
    uxImportedModelBusy = true, uxSyncModel();
    try {
      return await previousImport(...args);
    } finally {
      uxImportedModelBusy = false, uxSyncModel();
    }
  };
  const previousResultApply = luxApplyResult;
  luxApplyResult = async function(...args) {
    try {
      return await previousResultApply(...args);
    } finally {
      uxSyncModel();
    }
  }, openTechModal = function() {
    openModal('<span class="dialog-tag">从图片到实物</span><h2 id="dialogTitle">先确认形象，再确认实物。</h2><ol class="ux-workflow-list"><li><b>创作二创图片</b><p>上传清晰参考图，调整设定，生成并选定喜欢的角色。</p></li><li><b>制作彩色 3D 模型</b><p>用二创图生成模型，或导入已有模型，旋转检查配件和背面。</p></li><li><b>确认样品与报价</b><p>团队检查尺寸、壁厚、支撑与材料，再确认实样、费用和交期。</p></li><li><b>确认后制作与交付</b><p>提交制作意向不会直接付款。方案确认后，再安排打印、后处理与交付。</p></li></ol><button type="button" class="btn btn-hot" id="uxWorkflowStart">去创作我的角色</button>'), $("#uxWorkflowStart").onclick = () => {
      closeModal(), location.hash = "#/create";
    };
  }, $("#referenceChoose").onclick = () => {
    !fusionBusy && !uxUploadBusy && $("#referenceUpload").click();
  }, $("#removeReference").onclick = () => {
    selectCharacter(null), uxUploadMessage("已移除参考图。"), $("#referenceChoose").focus({ preventScroll: true });
  }, $("#referenceNext").onclick = () => {
    $(".fusion-actions").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "center" }), $("#generateFusion").focus({ preventScroll: true });
  };
  const zone = $("#referenceDropzone");
  zone.addEventListener("dragover", (event) => {
    event.preventDefault(), !fusionBusy && !uxUploadBusy && (event.dataTransfer.dropEffect = "copy", zone.classList.add("is-dragging"));
  }), zone.addEventListener("dragleave", (event) => {
    zone.contains(event.relatedTarget) || zone.classList.remove("is-dragging");
  }), zone.addEventListener("drop", (event) => {
    if (event.preventDefault(), zone.classList.remove("is-dragging"), !(fusionBusy || uxUploadBusy)) {
      if (event.dataTransfer.files.length !== 1) {
        uxUploadMessage("一次请选择一张参考图片，原来的图片已保留。", true);
        return;
      }
      uxLoadReference(event.dataTransfer.files[0]);
    }
  });
  for (const input of [$("#generatedImageUpload"), $("#modelUpload")]) {
    const label = input.closest("label");
    label.setAttribute("role", "button"), label.tabIndex = 0, label.addEventListener("keydown", (event) => {
      ["Enter", " "].includes(event.key) && !input.disabled && (event.preventDefault(), input.click());
    }), label.addEventListener("click", (event) => {
      input.disabled && (event.preventDefault(), event.stopPropagation());
    }, true);
  }
  const connected = $(".lux-connect-row>small");
  connected && (connected.textContent = "生图和建模使用你的 Aholo 额度");
  let returnFocus = null, previousOverflow = "", background = [];
  const previousOpen = openModal, previousClose = closeModal;
  openModal = function(markup) {
    $("#dialogBackdrop").hidden && (returnFocus = document.activeElement, previousOverflow = document.body.style.overflow, background = [...document.querySelectorAll("main,.nav-wrap,.site-footer")].map((element) => ({ element, inert: element.inert }))), previousOpen(markup);
    const title = $("#dialogContent").querySelector("h2,h1");
    title && !$("#dialogTitle") && (title.id = "dialogTitle"), background.forEach(({ element }) => element.inert = true);
  }, closeModal = function() {
    if (!$("#dialogBackdrop").hidden) {
      if ($("#njLeadForm")?.dataset.submitting === "true") {
        toast("作品正在提交，请稍候，避免重复发布。");
        return;
      }
      previousClose(), document.body.style.overflow = previousOverflow, background.forEach(({ element, inert }) => element.inert = inert), background = [], returnFocus?.isConnected && !returnFocus.disabled && returnFocus.getClientRects().length && returnFocus.focus({ preventScroll: true }), returnFocus = null;
    }
  }, document.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || $("#dialogBackdrop").hidden) return;
    const dialog = $(".dialog"), items = [...dialog.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled):not([type="hidden"]),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]')].filter((element) => element.getClientRects().length && element.tabIndex >= 0), first = items[0], last = items.at(-1);
    if (!first) {
      event.preventDefault(), dialog.focus();
      return;
    }
    event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement)) ? (event.preventDefault(), last.focus()) : !event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement)) && (event.preventDefault(), first.focus());
  }, true), document.addEventListener("click", (event) => {
    event.target.closest(".size-option") && queueMicrotask(uxSync);
  });
  const branding = () => document.body.classList.toggle("ux-host-branding", !!document.getElementById("nl-badge-frame"));
  branding(), new MutationObserver(branding).observe(document.body, { childList: true }), uxSync();
}
window.NAIWA_HERO_REFERENCES = {"spider-frog":"/zaowu-island/assets/cast/spider-frog.webp","raccoon-frog":"/zaowu-island/assets/cast/raccoon-frog.webp","titan-frog":"/zaowu-island/assets/cast/titan-frog.webp","yellow-frog":"/zaowu-island/assets/cast/yellow-frog.webp","red-frog":"/zaowu-island/assets/cast/red-frog.webp?v=zaowu-island-9","tree-frog":"/zaowu-island/assets/cast/tree-frog.webp"};
let nrEpoch = 0, nrPasteInput = null, nrVersionPending = false;
function nrClearPayer() {
  islandHideModelProgress();
  nrEpoch++, fusionRemember(null);
  try {
    localStorage.removeItem(LUX3D_JOB_KEY);
  } catch {
  }
  luxJob = null, generatedModel = null, modelSource = "none", window.NaiwaModel?.clear(), $("#modelDownload").hidden = true, $("#luxDownloadZip").hidden = true, window.dispatchEvent(new CustomEvent("naiwa:api-change")), nrRefreshAPI();
}
async function nrRefreshAPI() { const config = await luxRefreshConfig(); wsSync(); return config; }

async function nrOpenAPI() { return luxOpenConnection(); }

function nrUploadScope() {
  return $("#dialogBackdrop").hidden ? $(".page.is-active") : $("#dialogContent");
}
function nrIsActiveUpload(input, scope = nrUploadScope()) {
  return !!(input?.isConnected && scope?.contains(input) && !input.disabled);
}
function nrSetFiles(input, files) {
  if (!nrIsActiveUpload(input) || !files.length) return;
  const transfer = new DataTransfer();
  for (const file of files) transfer.items.add(file);
  input.files = transfer.files, input.dispatchEvent(new Event("change", { bubbles: true }));
}
function nrHandlePaste(event) {
  if (event.defaultPrevented) return;
  const files = [...event.clipboardData?.files || []];
  if (!files.length) return;
  const scope = nrUploadScope();
  if (!scope) return;
  const images = files.filter((file) => file.type.startsWith("image/") || /\.(png|jpe?g|webp)$/i.test(file.name)), accepts = (input2) => nrIsActiveUpload(input2, scope) && (input2.id === "modelUpload" ? files.length > images.length : images.length > 0), input = [event.target.closest?.(".nr-upload-zone,.file-upload")?.querySelector("input[type=file][data-nr-enhanced]"), nrPasteInput, ...scope.querySelectorAll("input[type=file][data-nr-enhanced]")].find(accepts);
  if (!input) return;
  event.preventDefault();
  const selectedFiles = input.id === "modelUpload" ? files : images;
  nrSetFiles(input, input.multiple ? selectedFiles : selectedFiles.slice(0, 1));
}
async function nrPaste(input) {
  nrPasteInput = input;
  try {
    if (!navigator.clipboard?.read) throw Error();
    const items = await navigator.clipboard.read(), files = [];
    for (const item of items) {
      const type = item.types.find((type2) => /^image\/(png|jpeg|webp)$/.test(type2));
      type && files.push(new File([await item.getType(type)], "粘贴的参考图." + type.split("/")[1], { type }));
    }
    if (!files.length) {
      toast("复制图片后按 Ctrl+V／⌘V，或拖入文件。");
      return;
    }
    nrSetFiles(input, input.multiple ? files : files.slice(0, 1));
  } catch {
    toast("点击上传区域后按 Ctrl+V／⌘V，或把图片拖进来。");
  }
}
function nrEnhanceUploads() {
  for (const input of document.querySelectorAll("input[type=file]")) {
    if (input.dataset.nrEnhanced || input.id === "frogSoundUpload" || input.id.startsWith("ws")) continue;
    input.dataset.nrEnhanced = "true";
    const zone = input.closest(".nj-field,.file-upload,label") || input.parentElement;
    if (!zone) continue;
    const model = input.id === "modelUpload", button = document.createElement("button");
    button.type = "button", button.className = "nr-paste", button.textContent = model ? "粘贴／拖入模型文件" : "▣ 粘贴图片", button.onclick = (event) => {
      event.preventDefault(), event.stopPropagation(), model ? (nrPasteInput = input, toast("复制模型文件后按 Ctrl+V／⌘V，或拖入模型与贴图。")) : nrPaste(input);
    }, zone.tagName === "LABEL" ? zone.insertAdjacentElement("afterend", button) : zone.append(button), zone.addEventListener("pointerdown", () => nrPasteInput = input), zone.addEventListener("focusin", () => nrPasteInput = input), input.id !== "referenceUpload" && (zone.classList.add("nr-upload-zone"), zone.addEventListener("dragover", (event) => {
      event.preventDefault(), zone.classList.add("is-dragging");
    }), zone.addEventListener("dragleave", () => zone.classList.remove("is-dragging")), zone.addEventListener("drop", (event) => {
      event.preventDefault(), zone.classList.remove("is-dragging");
      const files = [...event.dataTransfer.files];
      if (model && files.every((file) => file.type.startsWith("image/"))) {
        toast("图片请放进工坊的参考图区。");
        return;
      }
      nrSetFiles(input, input.multiple ? files : files.slice(0, 1));
    }));
  }
}
function nrSaveDraft() {
  try {
    return sessionStorage.setItem("naiwa-update-draft", JSON.stringify({ time: Date.now(), selected: selected?.id, customUpload, fusionImage, fusionKind, mix, vibe, gear, name: $("#customName").value, dimensions: $("#fusionDimensions").value, resultSettings: uxResultSettings })), true;
  } catch {
    return false;
  }
}
function nrRestoreDraft() {
  try {
    const text = sessionStorage.getItem("naiwa-update-draft");
    if (sessionStorage.removeItem("naiwa-update-draft"), !text) return;
    const draft = JSON.parse(text);
    if (Date.now() - draft.time > 864e5) return;
    selected = charById(draft.selected) || selected, { customUpload, fusionImage, fusionKind, mix, vibe, gear } = draft, uxResultSettings = draft.resultSettings || "";
    const dimensions = $("#fusionDimensions");
    [...dimensions.options].some((option) => option.value === draft.dimensions) && (dimensions.value = draft.dimensions);
    const name = $("#customName");
    name.value = draft.name || "", name.placeholder = customUpload ? "我的专属角色" : selected.name, $("#mixRange").value = mix;
    for (const [id, value] of [["vibeChips", vibe], ["gearChips", gear]]) for (const chip of document.querySelectorAll("#" + id + " .select-chip")) chip.classList.toggle("selected", chip.dataset.value === value);
    updatePreview();
  } catch {
  }
}
async function nrCheckVersion() {
  if (!(document.hidden || nrVersionPending)) try {
    const r = await fetch("/zaowu-island/version.json", { cache: "no-store" });
    if (!r.ok) return;
    const d = await r.json(), current = document.querySelector("meta[name=naiwa-version]")?.content;
    if (!current || !d.version || current === d.version) return;
    nrVersionPending = true;
    const update = () => fusionBusy || modelBusy || !$("#dialogBackdrop").hidden || !nrSaveDraft() ? false : (location.reload(), true);
    if (!document.activeElement?.matches("input,textarea,select") && update()) return;
    const banner = document.createElement("div");
    banner.className = "nr-update", banner.innerHTML = '<span>新功能已就绪，保留当前创作后更新。</span><button type="button">更新当前页面</button>', banner.querySelector("button").onclick = () => {
      update() || toast("请先完成当前任务或关闭弹窗，分享链接保持不变。");
    }, document.body.append(banner);
  } catch {
  }
}
function setupRelease() {
  for (const c of CHARACTERS) c.reference = window.NAIWA_HERO_REFERENCES[c.id];
  const previous = uxSync;
  uxSync = function() {
    previous(), $("#sourceBadge").textContent = customUpload ? "你上传的参考图" : "原始 IP · 未融合", $("#sourceCaption").textContent = customUpload ? "参考：" + customUpload.name : (selected?.short || "原始 IP") + " · 原始角色参考";
  };
  const dimensions = document.createElement("div");
  dimensions.className = "editor-field", dimensions.innerHTML = '<label for="fusionDimensions">生成图片尺寸</label><select id="fusionDimensions"><option value="1024x1536">竖版 2:3 · 1024 × 1536</option><option value="1024x1024">方图 1:1 · 1024 × 1024</option><option value="1536x1024">横版 3:2 · 1536 × 1024</option></select><small>保留完整角色；输出会适配所选画布，不拉伸、不裁掉配件。</small>', $("#customName").closest(".editor-field").before(dimensions), $("#fusionDimensions").addEventListener("change", () => updatePreview()), $("#customName").value = "", $("#customName").placeholder = selected?.name || "给你的奶蛙起个名字", updatePreview(), $("#luxConnect").onclick = () => void nrOpenAPI(), window.NaiwaPersonalAPI = { open: nrOpenAPI, refresh: nrRefreshAPI, get epoch() {
    return nrEpoch;
  } };
  const oldOpen = openModal;
  openModal = function(markup) {
    oldOpen(markup), queueMicrotask(nrEnhanceUploads);
  }, document.addEventListener("paste", nrHandlePaste), window.addEventListener("naiwa-account-change", (event) => {
    const next = event.detail?.accountId || "guest";
    let old = null;
    try {
      old = sessionStorage.getItem("naiwa-current-account"), sessionStorage.setItem("naiwa-current-account", next);
    } catch {
    }
    (!event.detail?.initial || old && old !== next) && (nrClearPayer(), $("#luxTask").hidden = true, $("#luxReference") && ($("#luxReference").hidden = true), fusionImage = null, customUpload = null, fusionKind = "none", updatePreview());
  }), nrEnhanceUploads(), nrRestoreDraft(), nrRefreshAPI(), setInterval(nrCheckVersion, 6e4), window.addEventListener("focus", () => void nrCheckVersion());
}
let wsReady = false, wsMode = "current", wsReference = null, wsNameEdited = false, wsReading = false, wsAutoRestore = false, wsLastInput = "", wsLastHistory = "";
const wsAccountKey = () => window.NaiwaAccount?.current?.id || "guest", wsHistoryKey = () => "zaowu-lux3d-workshop-v1:" + encodeURIComponent(wsAccountKey());
function wsMessage(message, error = false) {
  const node = $("#wsReferenceStatus");
  node.textContent = message, node.dataset.error = String(error);
}
function wsCurrentReference() {
  const image = fusionImage;
  return image ? { image, name: $("#customName").value.trim() || selected?.name || "我的立体角色" } : null;
}
function wsChosenReference() {
  return wsMode === "current" ? wsCurrentReference() : wsReference;
}
function wsSync() {
  if (!wsReady) return;
  const reference = wsChosenReference(), ready = !!window.NaiwaModel?.ready, busy = modelBusy || uxImportedModelBusy, pending = luxJob?.taskid && luxJob.status === "pending";
  if (ready && modelSource === "local" && !busy) islandHideModelProgress();
  $("#wsUseCurrent").classList.toggle("active", wsMode === "current"), $("#wsUseUpload").classList.toggle("active", wsMode === "upload"), $("#wsUseCurrent").setAttribute("aria-pressed", String(wsMode === "current")), $("#wsUseUpload").setAttribute("aria-pressed", String(wsMode === "upload")), $("#wsReferenceImage").hidden = !reference, $("#wsReferenceEmpty").hidden = !!reference, $("#wsReferenceMeta").hidden = !reference, $("#wsRemoveImage").hidden = wsMode === "current", reference ? (wsLastInput !== reference.image && ($("#wsReferenceImage").src = reference.image, wsLastInput = reference.image), $("#wsReferenceLabel").textContent = (wsMode === "current" ? "来自改枣所：" : "已选择：") + reference.name, wsNameEdited || ($("#wsModelName").value = reference.name)) : wsNameEdited || ($("#wsModelName").value = "");
  const start = $("#start3DFromPrint");
  start.disabled = busy || wsReading || !reference && !pending, start.textContent = busy ? ($("#islandModelProgress").hidden ? "正在载入模型…" : $("#islandModelProgressTitle").textContent) : pending ? "继续查询已有任务" : "✳ 用这张图片生成 3D";
  for (const id of ["wsUseCurrent", "wsUseUpload", "wsChooseImage", "wsPasteImage", "wsRemoveImage", "wsModelName"]) $("#" + id).disabled = busy || wsReading;
  $("#wsDropzone").setAttribute("aria-busy", String(wsReading)), $("#wsPersonalKeyState").textContent = luxConfig?.ready ? "Aholo 已连接 · 使用你的额度" : "Aholo API 尚未连接", $("#wsConnectApi").textContent = luxConfig?.ready ? "管理 Aholo 连接" : "连接 Aholo API";
  const needsPreview = !ready && luxJob?.status === "complete";
  $("#wsPreviewRecovery").hidden = !needsPreview, $("#wsReloadPreview").disabled = busy, $("#wsPreviewLabel").textContent = ready ? "预览已载入 · 拖动旋转，滚轮或双指缩放" : busy ? "模型处理中 · 完成后自动载入" : needsPreview ? "文件已生成 · 等待载入预览" : "等待你的第一个立体角色", needsPreview && !busy && ($("#modelStatus").textContent = "已找到模型任务；预览尚未载入，可点击「重新载入预览」。"), ready && !busy && ($("#uxModelActionNote").textContent = generatedModel?.glbAssetId ? "模型已就绪，可旋转预览或导出。" : "本地模型已载入，可调整视角并导出。"), !ready && !busy && !generatedModel && ($("#uxModelActionNote").textContent = "先载入模型，再使用导出与视角工具。参考图片准备好后，也可以通过 Aholo Lux3D 生成。"), wsDrawHistory();
}
async function wsLoadImage(file) {
  if (!file || modelBusy || wsReading) return;
  if (!(file.type ? /^image\/(png|jpeg|webp)$/i.test(file.type) : /\.(png|jpe?g|webp)$/i.test(file.name))) {
    wsMessage("请选择 JPG、PNG 或 WEBP 图片。已有参考图已保留。", true);
    return;
  }
  if (file.size > 12 * 1024 * 1024) {
    wsMessage("图片超过 12MB，请压缩后重试。已有参考图已保留。", true);
    return;
  }
  wsReading = true, wsMessage("正在准备参考图片…"), wsSync();
  try {
    wsReference = { image: await optimizeUpload(file), name: file.name.replace(/\.[^.]+$/, "").slice(0, 80) || "我的立体角色" }, wsMode = "upload", wsNameEdited = false, wsMessage("图片已就绪。确认名称后点击生成；选择和粘贴图片不会提交任务。");
  } catch {
    wsMessage("无法读取这张图片，请换成清晰的 JPG、PNG 或 WEBP 后重试。", true);
  } finally {
    wsReading = false, $("#wsImageFile").value = "", wsSync();
  }
}
async function wsPasteImage() {
  if (!modelBusy) {
    if (!navigator.clipboard?.read) {
      $("#wsDropzone").focus(), wsMessage("请在图片上复制，然后在此区域按 Ctrl / ⌘ + V 粘贴。手机也可长按粘贴。");
      return;
    }
    try {
      const items = await navigator.clipboard.read();
      for (const item of items) {
        const type = item.types.find((type2) => /^image\/(png|jpeg|webp)$/.test(type2));
        if (type) {
          const blob = await item.getType(type);
          await wsLoadImage(new File([blob], "粘贴的奶蛙图片." + (type === "image/jpeg" ? "jpg" : type.split("/")[1]), { type }));
          return;
        }
      }
      wsMessage("剪贴板中没有图片。请复制图片本身，再粘贴到这里。", true);
    } catch {
      $("#wsDropzone").focus(), wsMessage("浏览器没有开放剪贴板读取，请在此区域按 Ctrl / ⌘ + V，或拖入图片。");
    }
  }
}
function wsReadHistory() {
  try {
    const rows = JSON.parse(localStorage.getItem(wsHistoryKey()) || "[]");
    return Array.isArray(rows) ? rows.filter((row) => row.taskid && row.reference?.image).slice(0, 4) : [];
  } catch {
    return [];
  }
}
function wsRememberJob(job) {
  if (!job?.taskid || !job.reference?.image) return;
  const owner = job.reference.workshopAccount;
  if (owner && owner !== wsAccountKey()) return;
  const rows = wsReadHistory(), copy = { taskid: job.taskid, status: job.status, archived: job.archived, kind: job.kind || "generation", created: job.created || Date.now(), reference: { image: job.reference.image, name: job.reference.name, workshopAccount: owner || wsAccountKey() } }, index = rows.findIndex((row) => row.taskid === job.taskid);
  index >= 0 && rows.splice(index, 1), rows.unshift(copy);
  try {
    localStorage.setItem(wsHistoryKey(), JSON.stringify(rows.slice(0, 4)));
  } catch {
  }
  wsLastHistory = "", wsDrawHistory();
}
function wsDrawHistory() {
  const rows = wsReadHistory(), signature = wsHistoryKey() + JSON.stringify(rows.map((row) => [row.taskid, row.status]));
  if (signature === wsLastHistory) return;
  wsLastHistory = signature, $(".ws-history-heading>span").textContent = window.NaiwaAccount?.current ? "当前账号在本浏览器的记录" : "本浏览器的访客记录";
  const list = $("#wsHistoryList");
  if (list.replaceChildren(), !rows.length) {
    const empty = document.createElement("p");
    empty.className = "ws-history-empty", empty.textContent = "开始生成后，可在这里找回已有任务。记录不会公开展示。", list.append(empty);
    return;
  }
  for (const job of rows) {
    const row = document.createElement("div");
    row.className = "ws-history-row";
    const icon = document.createElement("span");
    icon.textContent = job.status === "complete" ? "⬡" : job.status === "failed" ? "!" : "◷", icon.setAttribute("aria-hidden", "true");
    const info = document.createElement("div"), title = document.createElement("b"), detail2 = document.createElement("small");
    if (title.textContent = job.reference.name || "我的立体角色", detail2.textContent = (job.status === "complete" ? "模型文件已完成" : job.status === "failed" ? "这次任务未完成" : "已有任务，可继续查询") + " · " + new Date(job.created).toLocaleDateString("zh-CN") + " · #" + job.taskid, info.append(title, detail2), row.append(icon, info), job.status !== "failed") {
      const button = document.createElement("button");
      button.type = "button", button.textContent = job.status === "complete" ? "载入预览" : "继续查询", button.onclick = async () => {
        modelBusy || (luxJob = { ...job, reference: { ...job.reference } }, luxShowReference(job.reference), await luxResumeJob(), wsSync());
      }, row.append(button);
    }
    list.append(row);
  }
}
async function wsRestoreExisting() {
  if (wsAutoRestore) return wsAutoRestore;
  if (location.hash !== "#/print" || uxImportedModelBusy) return;
  wsAutoRestore = (async () => {
    try {
      if (window.njLuxSetup) await window.njLuxSetup;
      await window.NaiwaAccount?.ready;
      if (luxJob?.reference && (luxJob.reference.workshopAccount || "guest") !== wsAccountKey()) {
        luxJob = null;
        islandHideModelProgress();
        return;
      }
      if (location.hash === "#/print" && luxJob?.status === "complete" && luxConfig.ready &&
          !window.NaiwaModel?.ready && !modelBusy && !uxImportedModelBusy) {
        await luxResumeJob();
      }
    } catch {
      // The existing job stays in history if preview restoration cannot run yet.
    } finally {
      wsAutoRestore = false;
      wsSync();
    }
  })();
  return wsAutoRestore;
}

function setupWorkshopWorkspace() {
  if (wsReady) return;
  wsReady = true;
  $("#retextureModel").hidden = true;
  const originalSync = uxSyncModel;
  uxSyncModel = function() {
    originalSync(), wsSync();
  };
  const originalSnapshot = luxSnapshot;
  luxSnapshot = async function() {
    if (location.hash !== "#/print") return originalSnapshot();
    const chosen = wsChosenReference();
    if (!chosen) throw Error("请先在工坊选择、粘贴或拖入一张二创图片。");
    return { image: chosen.image.startsWith("data:image/") ? chosen.image : await toDataURI(await (await fetch(chosen.image)).blob()), name: ($("#wsModelName").value.trim() || chosen.name || "我的立体角色").slice(0, 80), workshopAccount: wsAccountKey() };
  };
  const originalStart = luxStartGeneration;
  luxStartGeneration = async function(reference) {
    return originalStart({ ...reference, workshopAccount: wsAccountKey() });
  };
  const originalReference = luxShowReference;
  luxShowReference = function(reference) {
    originalReference(reference), wsSync();
  };
  const originalConnection = luxShowConnection;
  luxShowConnection = function() {
    originalConnection(), wsSync();
  };
  const originalStage = luxStage;
  luxStage = function(...args) {
    originalStage(...args), wsSync();
  };
  const originalSave = luxSaveJob;
  luxSaveJob = function() {
    const owner = luxJob?.reference?.workshopAccount;
    owner && owner !== wsAccountKey() || (originalSave(), wsRememberJob(luxJob));
  };
  const originalApply = luxApplyResult;
  luxApplyResult = async function(result, job) {
    const epoch = window.NaiwaPersonalAPI?.epoch, account = wsAccountKey();
    if (!(job?.reference?.workshopAccount && job.reference.workshopAccount !== account)) try {
      const applied = await originalApply(result, job);
      if (account !== wsAccountKey() || epoch !== window.NaiwaPersonalAPI?.epoch) throw window.NaiwaModel?.clear(), generatedModel = null, modelSource = "none", $("#modelDownload").hidden = true, $("#luxDownloadZip").hidden = true, Error("登录或 API 连接已变更，本次旧连接的预览已停止。");
      return applied;
    } finally {
      wsSync();
    }
  }, $("#wsChooseImage").onclick = () => $("#wsImageFile").click(), $("#wsImageFile").onchange = (event) => void wsLoadImage(event.target.files?.[0]), $("#wsPasteImage").onclick = () => void wsPasteImage(), $("#wsUseCurrent").onclick = () => {
    wsMode = "current", wsNameEdited = false, wsMessage(wsCurrentReference() ? "已选用改枣所的当前二创图片。" : "改枣所还没有二创图片，可以先上传新图或去生成二创。"), wsSync();
  }, $("#wsUseUpload").onclick = () => {
    wsMode = "upload", wsNameEdited = false, wsSync(), wsReference || $("#wsImageFile").click();
  }, $("#wsRemoveImage").onclick = () => {
    wsReference = null, wsNameEdited = false, wsMessage("已移除这张参考图，现有模型和任务未改变。"), wsSync();
  }, $("#wsModelName").oninput = () => wsNameEdited = true, $("#wsConnectApi").onclick = () => {
    window.NaiwaPersonalAPI?.open ? window.NaiwaPersonalAPI.open() : luxOpenConnection(false);
  }, $("#start3DFromPrint").onclick = async () => {
    if (!modelBusy) {
      if (luxJob?.taskid && luxJob.status === "pending") {
        await luxResumeJob(), wsSync();
        return;
      }
      await generate3DModel(), wsSync();
    }
  }, $("#wsReloadPreview").onclick = async () => {
    await luxResumeJob(), wsSync();
  };
  const zone = $("#wsDropzone");
  zone.addEventListener("click", (event) => {
    event.target.id !== "wsImageFile" && !modelBusy && $("#wsImageFile").click();
  }), zone.addEventListener("keydown", (event) => {
    ["Enter", " "].includes(event.key) && !modelBusy && (event.preventDefault(), $("#wsImageFile").click());
  }), zone.addEventListener("dragover", (event) => {
    event.preventDefault(), modelBusy || (zone.classList.add("is-dragging"), event.dataTransfer.dropEffect = "copy");
  }), zone.addEventListener("dragleave", (event) => {
    zone.contains(event.relatedTarget) || zone.classList.remove("is-dragging");
  }), zone.addEventListener("drop", (event) => {
    if (event.preventDefault(), event.stopPropagation(), zone.classList.remove("is-dragging"), event.dataTransfer.files.length !== 1) {
      wsMessage("一次放入一张参考图，已有图片已保留。", true);
      return;
    }
    wsLoadImage(event.dataTransfer.files[0]);
  }), document.addEventListener("paste", (event) => {
    if (event.defaultPrevented || !$("#dialogBackdrop").hidden || !$("#page-print").classList.contains("is-active") || event.target.closest?.('input,textarea,[contenteditable="true"]')) return;
    const files = [...event.clipboardData?.files || []].filter((file) => file.type.startsWith("image/"));
    if (files.length) {
      if (event.preventDefault(), files.length !== 1) {
        wsMessage("一次粘贴一张参考图片，已有图片已保留。", true);
        return;
      }
      wsLoadImage(files[0]);
    }
  }), $("#modelView").addEventListener("dragover", (event) => event.preventDefault()), $("#modelView").addEventListener("drop", (event) => {
    event.preventDefault(), event.stopPropagation();
    const files = [...event.dataTransfer.files];
    files.length && !modelBusy && setupModelViewer(files);
  }), window.addEventListener("hashchange", () => {
    location.hash === "#/print" && (wsSync(), wsRestoreExisting());
  });
  const accountChanged = (event) => {
    if (event.detail?.initial && (!luxJob || (luxJob.reference?.workshopAccount || "guest") === wsAccountKey())) {
      wsLastHistory = "";
      wsSync();
      return;
    }
    islandHideModelProgress();
    wsReference = null, wsMode = "current", wsNameEdited = false, wsLastHistory = "", luxJob = null, generatedModel = null, modelSource = "none", window.NaiwaModel?.clear(), $("#modelDownload").hidden = true, $("#luxDownloadZip").hidden = true, $("#luxReference") && ($("#luxReference").hidden = true), $("#luxTask").hidden = true, uxSyncModel();
  };
  window.addEventListener("naiwa-account-change", accountChanged), window.addEventListener("naiwa:account-change", accountChanged), window.addEventListener("naiwa:api-change", () => uxSyncModel()), window.NaiwaWorkshop = { refresh: wsSync, loadReference: wsLoadImage, get reference() {
    return wsChosenReference();
  } }, wsSync(), wsRestoreExisting();
}
const islandAccountSessionKey = "zaowu-account-session";
const islandGuestNameKey = "zaowu-guest-nickname";
const islandGuestProfileKey = "zaowu-guest-profile";
const islandDefaultAvatar = "/zaowu-island/assets/cast/avatar.webp";
const islandAccountBase = location.hostname === "127.0.0.1"
  ? location.origin + "/api/island-account/"
  : "https://zaowu-island-api.netlify.app/api/island-account/";
let islandAccountToken = "";
try { islandAccountToken = sessionStorage.getItem(islandAccountSessionKey) || ""; } catch {}
window.NaiwaAccount = { current: null, ready: Promise.resolve(), refresh: refreshIslandAccount, open: openIslandPhone };

async function islandAccountRequest(action, body) {
  let response;
  try {
    const headers = {};
    if (islandAccountToken) headers.Authorization = "Bearer " + islandAccountToken;
    if (body !== undefined) headers["Content-Type"] = "application/json";
    response = await fetch(islandAccountBase + action, {
      method: body === undefined ? "GET" : "POST", headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      credentials: "omit", cache: "no-store", signal: AbortSignal.timeout(12000)
    });
  } catch {
    throw Error("暂时连不上手机号服务，请稍后再试。");
  }
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    throw Object.assign(Error(result?.error || "暂时连不上手机号服务，请稍后再试。"), { status: response.status });
  }
  return result;
}

function setIslandAccountToken(token) {
  islandAccountToken = token;
  try {
    if (token) sessionStorage.setItem(islandAccountSessionKey, token);
    else sessionStorage.removeItem(islandAccountSessionKey);
  } catch {}
}

function updateIslandAccount(account, initial = false) {
  const previousAccountId = window.NaiwaAccount.current?.id ?? null;
  const accountId = account?.id ?? null;
  window.NaiwaAccount.current = account;
  if (previousAccountId !== accountId) {
    window.dispatchEvent(new CustomEvent("naiwa-account-change", { detail: { initial, previousAccountId, accountId } }));
  }
  syncIslandProfileButton(account || islandGuestProfile());
  const loginButton = $("#islandHeaderLogin");
  if (loginButton) loginButton.hidden = Boolean(account);
  if (location.hash === "#/profile") renderIslandProfile();
}

async function refreshIslandAccount(initial = false) {
  const previous = islandAccountToken;
  const data = await islandAccountRequest("config");
  if (previous !== islandAccountToken) return data;
  if (previous && !data.account) setIslandAccountToken("");
  updateIslandAccount(data.account, initial);
  return data;
}

function islandGuestProfile() {
  try {
    const profile = JSON.parse(localStorage.getItem(islandGuestProfileKey) || "null");
    return profile || { nickname: localStorage.getItem(islandGuestNameKey) || "" };
  } catch {
    return {};
  }
}

function islandProfileDate(value) {
  if (!value) return "未填写";
  const date = new Date(value);
  return Number.isFinite(date.getTime())
    ? date.toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Shanghai" })
    : "未填写";
}

function islandPhoneLabel(phone) {
  if (!phone) return "未绑定";
  return phone.replace(/^(?:\+86)?(1\d{2})\d{4}(\d{4})$/, "$1****$2");
}

function islandProfileAvatar(profile) {
  const avatar = profile?.avatar;
  return typeof avatar === "string" && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(avatar)
    ? avatar
    : islandDefaultAvatar;
}

function syncIslandProfileButton(profile) {
  const nav = $("#quickCollection");
  const avatar = nav.querySelector("img");
  const source = islandProfileAvatar(profile);
  if (avatar.getAttribute("src") !== source) avatar.src = source;
  nav.setAttribute("aria-label", profile?.nickname ? profile.nickname + "的个人主页" : "打开个人主页");
}

function renderIslandProfile() {
  const root = $("#nfProfile");
  if (!root) return;
  const account = window.NaiwaAccount.current;
  const profile = account || islandGuestProfile();
  const name = profile.nickname || "岛上访客";
  root.innerHTML = `
    <section class="island-profile-hero" aria-labelledby="islandProfileName">
      <div class="island-profile-identity">
        <img class="island-profile-avatar" src="${islandProfileAvatar(profile)}" width="88" height="88" alt="">
        <div class="island-profile-intro">
          <p class="island-profile-tag">${account ? "已登录" : "访客"}</p>
          <h1 id="islandProfileName">${safeText(name)}</h1>
          ${account ? "" : '<p class="island-profile-note">访客资料保存在当前浏览器。</p>'}
        </div>
        <div class="island-profile-actions">
          <button type="button" class="btn btn-hot" data-island-account="profile">编辑资料</button>
          ${account
            ? '<button type="button" class="btn btn-outline" data-island-account="logout">退出登录</button>'
            : '<button type="button" class="btn btn-outline" data-island-account="login">登录/注册</button>'}
        </div>
      </div>
      <dl class="island-profile-details" aria-label="基本资料">
        <div><dt>出生日期</dt><dd>${safeText(islandProfileDate(profile.birthday))}</dd></div>
        <div><dt>绑定手机号</dt><dd>${safeText(islandPhoneLabel(account?.phone))}</dd></div>
        <div><dt>注册日期</dt><dd>${account?.createdAt ? safeText(islandProfileDate(account.createdAt)) : "未注册"}</dd></div>
      </dl>
    </section>`;
  $("#assetHistory").hidden = false;
}

const islandAuthViews = {
  login: { title: "登录枣物岛账号", hint: "用手机号和密码回到你的枣物间。", submit: "登录" },
  register: { title: "注册枣物岛账号", hint: "验证手机号，再设一个登录密码。", submit: "注册并登录" },
  reset: { title: "重置登录密码", hint: "验证绑定的手机号，再设置新密码。", submit: "重置并登录" }
};

async function openIslandPhone(mode = "login", preservedPhone = "") {
  const view = islandAuthViews[mode] || islandAuthViews.login;
  const needsSms = mode !== "login";
  openModal(`
    <div class="island-auth-dialog">
      <div class="island-auth-brand">
        <img src="/zaowu-island/assets/cast/avatar.webp" width="180" height="180" alt="枣物岛 Logo">
        <div><strong>枣物岛</strong><p>有个脑洞枣起来!</p></div>
      </div>
      <div class="island-phone-dialog island-auth-panel">
        <h2 id="dialogTitle">${view.title}</h2>
        <p>${view.hint}</p>
        <form id="islandPhoneForm">
          <label for="islandPhoneNumber">中国大陆手机号</label>
          <div class="island-phone-field"><span>+86</span><input id="islandPhoneNumber" name="phone" type="tel" inputmode="numeric" autocomplete="username" pattern="1[3-9][0-9]{9}" maxlength="11" required disabled placeholder="11 位手机号"></div>
          ${needsSms ? `<label for="islandPhoneCode">短信验证码</label>
            <div class="island-code-field"><input id="islandPhoneCode" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required disabled placeholder="6 位验证码"><button type="button" class="btn btn-outline" id="islandSendCode" disabled>获取验证码</button></div>` : ""}
          <label for="islandPassword">${mode === "login" ? "密码" : "新密码"}</label>
          <div class="island-password-field">
            <input id="islandPassword" name="password" type="password" autocomplete="${needsSms ? "new-password" : "current-password"}" maxlength="128" ${needsSms ? 'minlength="8"' : ''} required disabled placeholder="${needsSms ? "至少 8 个字符" : "输入登录密码"}">
            <button type="button" id="islandPasswordToggle" aria-controls="islandPassword" aria-pressed="false" disabled>显示密码</button>
          </div>
          <p id="islandPhoneStatus" class="island-phone-status" role="status">正在检查账号服务…</p>
          <button type="submit" class="btn btn-hot island-auth-submit" disabled>${view.submit}</button>
        </form>
        <div class="island-auth-links">
          ${mode === "login" ? '<button type="button" data-auth-view="reset">忘记密码</button>' : '<button type="button" data-auth-view="login">返回登录</button>'}
          ${mode === "register" ? "" : '<button type="button" data-auth-view="register">我要注册</button>'}
        </div>
        <p class="island-auth-notice">手机号用于账号登录和验证。</p>
      </div>
    </div>`);
  const form = $("#islandPhoneForm");
  const panel = form.closest(".island-auth-panel");
  const { phone, code, password } = form.elements;
  const status = $("#islandPhoneStatus");
  const submit = form.querySelector('[type="submit"]');
  const sendCode = $("#islandSendCode");
  const showPassword = $("#islandPasswordToggle");
  phone.value = preservedPhone;
  let challenge = "", retryAt = 0, timer, busy = false, available = false;

  function setControls() {
    clearTimeout(timer);
    if (!form.isConnected) return;
    phone.disabled = password.disabled = showPassword.disabled = !available;
    phone.readOnly = password.readOnly = busy;
    submit.disabled = !available || busy || needsSms && !challenge;
    if (!sendCode) return;
    code.disabled = !available;
    code.readOnly = busy;
    const seconds = Math.max(0, Math.ceil((retryAt - Date.now()) / 1000));
    sendCode.disabled = !available || busy || seconds > 0;
    sendCode.textContent = seconds ? seconds + " 秒后重发" : challenge ? "重新发送" : "获取验证码";
    if (seconds) timer = setTimeout(setControls, 500);
  }

  function setMessage(message, error = false) {
    status.textContent = message;
    status.dataset.error = String(error);
  }

  for (const button of panel.querySelectorAll("[data-auth-view]")) {
    button.onclick = () => {
      if (!busy) void openIslandPhone(button.dataset.authView, phone.value);
    };
  }
  showPassword.onclick = () => {
    const visible = password.type === "password";
    password.type = visible ? "text" : "password";
    showPassword.textContent = visible ? "隐藏密码" : "显示密码";
    showPassword.setAttribute("aria-pressed", String(visible));
  };
  phone.addEventListener("input", () => {
    if (!challenge) return;
    challenge = "";
    code.value = "";
    setMessage("手机号已修改，请重新获取验证码。");
    setControls();
  });
  if (sendCode) sendCode.onclick = async () => {
    if (!available || busy || !phone.reportValidity()) return;
    busy = true;
    setControls();
    setMessage("正在派送短信…");
    try {
      const result = await islandAccountRequest("send", { phone: phone.value, purpose: mode });
      if (!form.isConnected) return;
      challenge = result.challenge;
      retryAt = Date.now() + result.retryAfter * 1000;
      code.value = "";
      setMessage("验证码已发送，" + Math.ceil(result.expiresIn / 60) + " 分钟内有效。");
      code.focus();
    } catch (error) {
      setMessage(error.message, true);
    } finally {
      busy = false;
      setControls();
    }
  };
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!available || busy || needsSms && !challenge) return;
    busy = true;
    setControls();
    setMessage(needsSms ? "正在核对验证码…" : "正在登录…");
    try {
      const body = { phone: phone.value, password: password.value };
      const result = needsSms
        ? await islandAccountRequest("verify", { ...body, purpose: mode, challenge, code: code.value })
        : await islandAccountRequest("login", body);
      if (!form.isConnected) return;
      setIslandAccountToken(result.token);
      updateIslandAccount(result.account);
      closeModal();
      location.hash = "#/profile";
      toast("登录成功，来接着枣吧！");
    } catch (error) {
      setMessage(error.message, true);
    } finally {
      busy = false;
      setControls();
    }
  });
  try {
    const { phoneReady, passwordReady } = await refreshIslandAccount();
    if (!form.isConnected) return;
    available = needsSms ? phoneReady === true : passwordReady === true;
    setControls();
    setMessage(available ? "" : needsSms
      ? "短信服务尚未开通。你可以先在枣物间编辑访客资料。"
      : "手机号登录尚未开通。你可以先在枣物间编辑访客资料。");
    if (available) phone.focus();
    else panel.querySelector("[data-auth-view]")?.focus();
  } catch (error) {
    setMessage(error.message, true);
  }
}

async function prepareIslandAvatar(file) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 12 * 1024 * 1024) {
    throw Error("请选择 12 MB 以内的 JPG、PNG 或 WebP 图片。");
  }
  const url = URL.createObjectURL(file);
  const image = new Image();
  try {
    image.src = url;
    await image.decode();
    const { naturalWidth: width, naturalHeight: height } = image;
    const crop = Math.min(width, height);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const context = canvas.getContext("2d");
    context.fillStyle = "#fff5e1";
    context.fillRect(0, 0, 256, 256);
    context.drawImage(image, (width - crop) / 2, (height - crop) / 2, crop, crop, 0, 0, 256, 256);
    return canvas.toDataURL("image/jpeg", .84);
  } catch {
    throw Error("无法读取这张图片，请换一张头像。");
  } finally {
    URL.revokeObjectURL(url);
  }
}

function editIslandProfile() {
  const account = window.NaiwaAccount.current;
  const profile = account || islandGuestProfile();
  openModal(`<div class="island-phone-dialog island-profile-edit">
      <h2 id="dialogTitle">编辑个人资料</h2>
      ${account ? "" : "<p>访客资料保存在当前浏览器。</p>"}
      <form id="islandProfileForm">
        <div class="island-avatar-editor">
          <img class="island-profile-avatar" id="islandAvatarPreview" width="88" height="88" src="${islandProfileAvatar(profile)}" alt="头像预览">
          <div>
            <label class="island-edit-label" for="islandAvatarFile">头像</label>
            <input type="file" id="islandAvatarFile" accept="image/jpeg,image/png,image/webp" hidden>
            <div class="island-avatar-actions">
              <button type="button" class="btn btn-outline" id="islandAvatarChoose">上传头像</button>
              <button type="button" class="btn btn-outline" id="islandAvatarReset">用默认头像</button>
            </div>
          </div>
        </div>
        <label for="islandProfileNameInput">名称</label>
        <input id="islandProfileNameInput" name="nickname" autocomplete="nickname" required maxlength="20" placeholder="岛上怎么称呼你？">
        <label for="islandProfileBirthday">出生日期 <small>选填</small></label>
        <input type="date" id="islandProfileBirthday" name="birthday" autocomplete="bday">
        <p class="island-phone-status" role="status"></p>
        <div class="island-profile-edit-actions">
          <button type="button" class="btn btn-outline" id="islandCancelProfile">取消</button>
          <button type="submit" class="btn btn-hot">保存资料</button>
        </div>
      </form>
    </div>`);
  const form = $("#islandProfileForm");
  const status = form.querySelector('[role="status"]');
  const preview = $("#islandAvatarPreview");
  const fileInput = $("#islandAvatarFile");
  const choose = $("#islandAvatarChoose");
  const reset = $("#islandAvatarReset");
  const save = form.querySelector('[type="submit"]');
  let avatar = profile.avatar || "";
  form.elements.nickname.value = profile.nickname || "";
  form.elements.birthday.value = profile.birthday || "";
  form.elements.birthday.max = new Date(Date.now() + 8 * 3600_000).toISOString().slice(0, 10);

  choose.onclick = () => fileInput.click();
  reset.onclick = () => {
    avatar = "";
    preview.src = islandDefaultAvatar;
    status.textContent = "";
  };
  fileInput.onchange = async () => {
    const [file] = fileInput.files;
    fileInput.value = "";
    if (!file) return;
    choose.disabled = reset.disabled = save.disabled = true;
    status.textContent = "正在准备头像…";
    try {
      avatar = await prepareIslandAvatar(file);
      preview.src = avatar;
      status.textContent = "";
    } catch (error) {
      status.textContent = error.message;
    } finally {
      choose.disabled = reset.disabled = save.disabled = false;
    }
  };
  $("#islandCancelProfile").onclick = () => {
    closeModal();
    $("#nfProfile [data-island-account=profile]")?.focus();
  };
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (save.disabled) return;
    const nickname = form.elements.nickname.value.trim();
    if (!nickname || [...nickname].length > 20 || /\p{C}/u.test(nickname)) {
      status.textContent = "请输入 1 到 20 个字的名称。";
      return;
    }
    const updated = { nickname, birthday: form.elements.birthday.value, avatar };
    save.disabled = choose.disabled = reset.disabled = true;
    status.textContent = "正在保存…";
    try {
      if (account) {
        const result = await islandAccountRequest("profile", updated);
        if (window.NaiwaAccount.current?.id !== account.id) return;
        updateIslandAccount(result.account);
      } else {
        localStorage.setItem(islandGuestProfileKey, JSON.stringify(updated));
        syncIslandProfileButton(updated);
        renderIslandProfile();
      }
      if (form.isConnected) closeModal();
      $("#nfProfile [data-island-account=profile]")?.focus();
      toast("资料保存好啦！");
    } catch (error) {
      status.textContent = account ? error.message : "当前浏览器无法保存访客资料。";
    } finally {
      save.disabled = choose.disabled = reset.disabled = false;
    }
  });
}

async function logoutIslandAccount(button) {
  button.disabled = true;
  try {
    await islandAccountRequest("logout", {});
  } catch (error) {
    if (error.status !== 401) {
      button.disabled = false;
      toast(error.message);
      return;
    }
  }
  setIslandAccountToken("");
  updateIslandAccount(null);
  toast("已退出登录，可以继续逛岛。");
}

function setupAccount() {
  const avatar = $("#quickCollection");
  const loginButton = document.createElement("button");
  loginButton.type = "button";
  loginButton.id = "islandHeaderLogin";
  loginButton.className = "island-header-login";
  loginButton.textContent = "登录/注册";
  loginButton.setAttribute("aria-label", "登录或注册枣物岛账号");
  loginButton.dataset.islandAccount = "login";
  avatar.closest(".nj-account").before(loginButton);
  const renderCommunityNavigation = nfNavProfile;
  nfNavProfile = function() {
    renderCommunityNavigation();
    syncIslandProfileButton(window.NaiwaAccount.current || islandGuestProfile());
  };
  syncIslandProfileButton(islandGuestProfile());
  if (islandAccountToken) window.NaiwaAccount.ready = refreshIslandAccount(true).catch(() => null);
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-island-account]");
    if (!button) return;
    if (button.dataset.islandAccount === "login" || button.dataset.islandAccount === "register") {
      void openIslandPhone(button.dataset.islandAccount);
    }
    if (button.dataset.islandAccount === "profile") editIslandProfile();
    if (button.dataset.islandAccount === "logout") void logoutIslandAccount(button);
  });
  const previousJoin = clubJoin;
  clubJoin = async function (...args) {
    await window.NaiwaAccount.ready;
    if (!window.NaiwaAccount.current) return openIslandPhone();
    return previousJoin(...args);
  };
  if (location.hash === "#/profile") renderIslandProfile();
}

let assetDB, assetLimit = 9, assetRenderSequence = 0, assetViewOwner = null;
const assetPreviewURLs = [], assetOwner = () => window.NaiwaAccount?.current?.id || "guest";
function assetOpen() {
  return assetDB || (assetDB = new Promise((resolve, reject) => {
    const request = indexedDB.open("naiwa-owned-assets", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("assets", { keyPath: "id" }), request.onsuccess = () => resolve(request.result), request.onerror = () => reject(request.error);
  }).catch((error) => {
    throw assetDB = null, error;
  })), assetDB;
}
async function assetAll(owner = assetOwner()) {
  const db = await assetOpen(), prefix = owner + ":";
  return new Promise((resolve, reject) => {
    const request = db.transaction("assets").objectStore("assets").getAll(IDBKeyRange.bound(prefix, prefix + "￿"));
    request.onsuccess = () => resolve(request.result.filter((record) => record.owner === owner).sort((a, b) => b.time - a.time)), request.onerror = () => reject(request.error);
  });
}
async function assetGet(id) {
  const db = await assetOpen();
  return new Promise((resolve, reject) => {
    const request = db.transaction("assets").objectStore("assets").get(id);
    request.onsuccess = () => resolve(request.result), request.onerror = () => reject(request.error);
  });
}
async function assetPut(record) {
  const db = await assetOpen();
  await new Promise((resolve, reject) => {
    const transaction = db.transaction("assets", "readwrite");
    transaction.objectStore("assets").put(record), transaction.oncomplete = resolve, transaction.onabort = () => reject(transaction.error);
  }), location.hash === "#/profile" && record.owner === assetOwner() && assetRender();
}
async function assetSaveImage(image, job, owner) {
  const blob = await (await fetch(image)).blob();
  await assetPut({ id: owner + ":image:" + job.archiveId, owner, type: "image", name: job.name, blob, time: Date.now() });
}
async function assetArchiveModel(url, job, owner) {
  const id = owner + ":model:" + job.taskid, existing = await assetGet(id).catch(() => null);
  if (existing?.owner === owner && existing.blob?.size) return { blob: existing.blob, archived: true };
  const response = await fetch(url, { credentials: "same-origin", cache: "no-store" });
  if (!response.ok) throw Error("模型下载暂时中断，请重新载入这个任务");
  const blob = await response.blob(), header = new DataView(await blob.slice(0, 12).arrayBuffer());
  if (blob.size < 20 || header.getUint32(0, true) !== 1179937895 || header.getUint32(4, true) !== 2 || header.getUint32(8, true) !== blob.size) throw Error("Lux3D 返回的文件无法识别为完整的 GLB 模型");
  if (job.archived) return { blob, archived: true };
  try {
    return await assetPut({ id, owner, type: "model", name: job.reference.name, blob, image: job.reference.image, time: Date.now() }), { blob, archived: true };
  } catch {
    return { blob, archived: false };
  }
}
async function assetLoad(record) {
  record.owner !== assetOwner() || modelBusy || uxImportedModelBusy || (location.hash = "#/print", !await setupModelViewer([new File([record.blob], record.name + ".glb", { type: "model/gltf-binary" })], { fromAsset: true }) || record.owner !== assetOwner()) || (wsNameEdited = true, $("#wsModelName").value = record.name, toast("创作记录里的模型已载入"));
}
function assetDownload(record) {
  if (record.owner !== assetOwner()) return;
  const a = document.createElement("a"), url = URL.createObjectURL(record.blob), extensions = { "image/jpeg": ".jpg", "image/webp": ".webp", "image/png": ".png" };
  a.href = url, a.download = record.name + (record.type === "model" ? ".glb" : extensions[record.blob.type] || ".png"), document.body.append(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(url), 1e4);
}
async function assetDelete(record) {
  if (record.owner !== assetOwner() || !confirm("删除当前浏览器里的这份创作记录？")) return;
  const db = await assetOpen();
  await new Promise((resolve, reject) => {
    const transaction = db.transaction("assets", "readwrite");
    transaction.objectStore("assets").delete(record.id), transaction.oncomplete = resolve, transaction.onabort = () => reject(transaction.error);
  }), assetRender();
}
async function assetUseImage(record) {
  const image = await toDataURI(record.blob);
  record.owner === assetOwner() && ($("#customName").value = record.name, showFusionResult(image, "imported"), location.hash = "#/create");
}
let assetFilter = "all";
const assetDate = new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium", timeZone: "Asia/Shanghai" });

function assetPreview(record) {
  if (record.owner !== assetOwner()) return;
  const model = record.type === "model";
  const source = URL.createObjectURL(record.blob);
  openModal(`
    <div class="island-gallery-dialog">
      <h2 id="dialogTitle">${safeText(record.name)}</h2>
      ${model ? '<div class="island-model-preview"><img alt="模型参考图" hidden><p role="status">正在载入 3D 模型…</p><button class="btn btn-soft" type="button" hidden>↻ 重置视角</button></div>'
        : '<img class="island-gallery-full-image" alt="二创作品">'}
      <div class="dialog-actions">
        <button class="btn btn-hot" type="button" data-preview-open>${model ? "在 3D 工坊打开" : "带去 3D 工坊"}</button>
        <button class="btn btn-outline" type="button" data-preview-download>下载作品</button>
      </div>
    </div>`);
  const panel = $("#dialogContent .island-gallery-dialog");
  const backdrop = $("#dialogBackdrop");
  function closeWhenPrivate() {
    if (panel.isConnected && (record.owner !== assetOwner() || location.hash !== "#/profile")) closeModal();
  }
  const dispose = new MutationObserver(() => {
    if (panel.isConnected && !backdrop.hidden) return;
    dispose.disconnect();
    URL.revokeObjectURL(source);
    window.removeEventListener("naiwa-account-change", closeWhenPrivate);
    window.removeEventListener("hashchange", closeWhenPrivate);
  });
  dispose.observe(backdrop, { attributes: true, attributeFilter: ["hidden"], childList: true, subtree: true });
  window.addEventListener("naiwa-account-change", closeWhenPrivate);
  window.addEventListener("hashchange", closeWhenPrivate);

  const image = panel.querySelector("img");
  if (model) {
    const host = panel.querySelector(".island-model-preview");
    if (record.image) {
      image.src = record.image;
      image.hidden = false;
    }
    import("/zaowu-island/assets/island-cast-viewer.mjs?v=zaowu-island-9")
      .then(({ mountCastModel }) => {
        if (host.isConnected && !backdrop.hidden && record.owner === assetOwner()) return mountCastModel(host, source);
      })
      .catch(() => {
        if (host.isConnected) host.querySelector("[role=status]").textContent = "预览未能载入，可以试试在 3D 工坊打开。";
      });
  } else {
    image.alt = record.name;
    image.src = source;
  }
  panel.querySelector("[data-preview-download]").onclick = () => assetDownload(record);
  panel.querySelector("[data-preview-open]").onclick = async () => {
    if (record.owner !== assetOwner()) return;
    closeModal();
    try {
      if (model) {
        if (modelBusy || uxImportedModelBusy) {
          toast("3D 工坊还在处理上一件作品，请稍后打开。");
          return;
        }
        await assetLoad(record);
      } else {
        const image = await toDataURI(record.blob);
        if (record.owner !== assetOwner()) return;
        $("#customName").value = record.name;
        showFusionResult(image, "imported");
        wsMode = "current";
        wsNameEdited = false;
        location.hash = "#/print";
        wsSync();
      }
    } catch {
      toast("这件作品暂时无法打开，请稍后重试。");
    }
  };
}

function assetCard(record, index) {
  const model = record.type === "model", card = document.createElement("article");
  card.className = "asset-card island-gallery-card";
  card.dataset.type = record.type;
  card.innerHTML = '<button type="button" class="asset-card-preview"><span class="island-gallery-placeholder" aria-hidden="true"></span><span class="island-gallery-type"></span></button><div class="asset-card-body"><h3></h3><time></time><div class="asset-card-actions"></div></div>';
  const preview = card.querySelector(".asset-card-preview");
  preview.setAttribute("aria-label", "预览" + record.name);
  preview.onclick = () => assetPreview(record);
  preview.querySelector(".island-gallery-placeholder").textContent = model ? "⬡" : "▧";
  preview.querySelector(".island-gallery-type").textContent = model ? "3D 模型" : "二创图";
  const image = model ? record.image : URL.createObjectURL(record.blob);
  if (image) {
    if (!model) assetPreviewURLs.push(image);
    const thumbnail = document.createElement("img");
    thumbnail.alt = model ? "模型参考图" : "";
    thumbnail.loading = index < 3 ? "eager" : "lazy";
    thumbnail.decoding = "async";
    thumbnail.onload = () => { preview.dataset.thumbnailReady = "true"; };
    thumbnail.onerror = () => thumbnail.remove();
    thumbnail.src = image;
    preview.append(thumbnail);
  }
  card.querySelector("h3").textContent = record.name;
  const date = new Date(record.time), time = card.querySelector("time");
  if (Number.isFinite(date.getTime())) {
    time.dateTime = date.toISOString();
    time.textContent = assetDate.format(date);
  } else time.hidden = true;
  const actions = card.querySelector(".asset-card-actions");
  for (const [label, action] of [[model ? "预览模型" : "查看图片", assetPreview], ["下载", assetDownload], ["移除", assetDelete]]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-outline" + (action === assetDelete ? " asset-delete" : "");
    button.textContent = label;
    button.setAttribute("aria-label", label + " " + record.name);
    button.onclick = async () => {
      try {
        await action(record);
      } catch {
        toast("作品操作失败，请重试。");
      }
    };
    actions.append(button);
  }
  return card;
}

async function assetRender() {
  const sequence = ++assetRenderSequence;
  const root = $("#assetItems"), status = $("#assetStatus"), more = $("#assetMore");
  const buttons = Array.from($("#assetHistory").querySelectorAll("[data-asset-filter]"));
  function clear() {
    root.replaceChildren();
    for (const url of assetPreviewURLs.splice(0)) URL.revokeObjectURL(url);
  }
  function setCounts(counts) {
    for (const button of buttons) {
      const kind = button.dataset.assetFilter;
      button.setAttribute("aria-pressed", String(kind === assetFilter));
      button.querySelector("span").textContent = String(counts[kind]);
    }
  }
  const active = location.hash === "#/profile";
  if (!active || assetViewOwner !== assetOwner()) {
    clear();
    assetViewOwner = null;
    assetFilter = "all";
    assetLimit = 9;
    more.hidden = true;
    status.textContent = "正在读取作品…";
    setCounts({ all: 0, image: 0, model: 0 });
  }
  if (!active) return;
  root.setAttribute("aria-busy", "true");
  try {
    await window.NaiwaAccount.ready;
    const owner = assetOwner();
    const works = (await assetAll(owner)).filter(record =>
      (record.type === "model" || record.type === "image") && record.blob instanceof Blob && record.blob.size);
    if (sequence !== assetRenderSequence || owner !== assetOwner() || location.hash !== "#/profile") return;
    const images = works.filter(record => record.type === "image").length;
    setCounts({ all: works.length, image: images, model: works.length - images });
    const items = assetFilter === "all" ? works : works.filter(record => record.type === assetFilter);
    clear();
    assetViewOwner = owner;
    root.append(...items.slice(0, assetLimit).map(assetCard));
    status.textContent = items.length ? "" : assetFilter === "image" ? "还没有二创图。去枣物改枣所生成一张吧。"
      : assetFilter === "model" ? "还没有 3D 模型。在 3D 工坊生成后就能在这里查看。"
      : "枣物间给你留了位置。第一张二创图或第一个 3D 模型完成后，会自动出现在这里。";
    more.hidden = items.length <= assetLimit;
  } catch {
    if (sequence !== assetRenderSequence) return;
    clear();
    more.hidden = true;
    setCounts({ all: 0, image: 0, model: 0 });
    status.textContent = "当前无法读取作品，请刷新重试。";
  } finally {
    if (sequence === assetRenderSequence) root.setAttribute("aria-busy", "false");
  }
}


function setupAssets() {
  $("#assetHistory").addEventListener("click", event => {
    const filter = event.target.closest("[data-asset-filter]");
    if (!filter || assetFilter === filter.dataset.assetFilter) return;
    assetFilter = filter.dataset.assetFilter;
    assetLimit = 9;
    void assetRender();
  });
  const previousImport = setupModelViewer;
  setupModelViewer = async function(files, options) {
    const owner = assetOwner(), model = await previousImport(files, options);
    if (!model || options?.fromAsset || owner !== assetOwner()) return model;
    try {
      const { blob, name } = await NaiwaModel.exportForGame();
      await assetPut({ id: owner + ":model:" + crypto.randomUUID(), owner, type: "model", name, blob, time: Date.now() });
    } catch {
      toast("导入的模型未能自动保存，请下载备份。");
    }
    return model;
  }, exportCurrentModel = async () => {
    const button = $("#exportModelBtn");
    button.disabled = true;
    try {
      if (!window.NaiwaModel?.ready) throw Error("请先载入模型再导出。");
      await NaiwaModel.exportLocal($("#modelExportFormat").value, Math.round(printSize * 10));
    } catch (error) {
      toast(error.message);
    } finally {
      uxSyncModel();
    }
  }, $("#assetRegenerate").onclick = () => {
    modelBusy || confirm("重新生成会使用你的 Aholo 额度，原模型会保留在创作记录中。继续吗？") && generate3DModel();
  }, $("#assetMore").onclick = () => {
    assetLimit += 9, assetRender();
  }, window.addEventListener("hashchange", () => void assetRender()), window.addEventListener("naiwa-account-change", () => void assetRender()), window.NaiwaAccount.ready.then(async () => {
    
    assetRender();
    if (location.hash !== "#/print") return;
    await wsRestoreExisting();
    if (location.hash !== "#/print" || modelBusy || luxJob?.status === "pending" || window.NaiwaModel?.ready) return;
    const owner = assetOwner(), last = (await assetAll(owner)).find((record) => record.type === "model");
    last && location.hash === "#/print" && !modelBusy && !window.NaiwaModel?.ready && await assetLoad(last);
  }).catch(() => {
  });
}

