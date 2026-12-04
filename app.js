/**
 * 文章数据：修改此数组即可更新博客条目。
 * image 指向仓库根目录下的截图文件名，可按需替换为外链图。
 */
const POSTS = [
  {
    id: "01",
    title: "推荐",
    excerpt: "冒险者公会的推荐页。先登录站内账号，再看你可能喜欢。",
    image: "./works/work-01.jpg",
    links: [{ name: "推荐", href: "https://mxzgh.com/recommend.php" }],
  },
  {
    id: "02",
    title: "JavaScript：在线记忆宫殿笔记",
    excerpt: "一种创新形式的笔记，结合我的世界和记事本，更加能够拟合人的记忆。",
    image: "./works/work-02.jpg",
    links: [
      { name: "GitHub", href: "https://github.com/maya970/memory-palace" },
      { name: "静态展示页", href: "https://memory-palace-jkyy.vercel.app/" },
    ],
  },
  {
    id: "03",
    title: "PowerShell：开源运行库",
    excerpt: "人人都需要的免费安装 Windows 所需的运行库集成软件，不再使用网上 dll 收费。",
    image: "./works/work-03.jpg",
    links: [{ name: "GitHub", href: "https://github.com/maya970/OpenRuntime" }],
  },
  {
    id: "04",
    title: "安卓：极简TXT",
    excerpt: "创造一个简单，开源，安全的 txt 浏览器。",
    image: "./works/work-04.jpg",
    links: [
      { name: "GitHub", href: "https://github.com/maya970/jijian-txt" },
      { name: "静态展示页", href: "https://jijian-txt.vercel.app/" },
    ],
  },
  {
    id: "05",
    title: "PHP网站：马克书库",
    excerpt: "继冷门历史小说之后新做的网站，想尽可能覆盖全部品类的小说。两万多本书没法逐本看完，只希望整理得还像那么一回事。",
    image: "./works/work-05.jpg",
    links: [
      { name: "GitHub", href: "https://github.com/maya970/allnovelindex" },
      { name: "静态展示页", href: "https://allnovelindex.vercel.app/" },
    ],
  },
  {
    id: "06",
    title: "安卓：本地化无广告扫码器",
    excerpt: "扫码不该总是伴随着联网和对二维码内容的不确定访问。这个软件尽量本地化，让手机上的二维码能被自己看完。",
    image: "./works/work-06.jpg",
    links: [
      { name: "GitHub", href: "https://github.com/maya970/saomiao" },
      { name: "静态展示页", href: "https://saomiao.vercel.app/" },
    ],
  },
  {
    id: "07",
    title: "PHP网站：冷门历史小说",
    excerpt: "以前很喜欢看历史穿越小说，书单一轮轮 404 之后就很难再找到能看的。这个站汇总了截至 2024 年共 8853 本历史穿越小说。",
    image: "./works/work-07.jpg",
    links: [
      { name: "GitHub", href: "https://github.com/maya970/Dark_light_novel_2024/" },
      { name: "静态展示页", href: "https://booklist-git-master-maya970s-projects.vercel.app/" },
    ],
  },
  {
    id: "08",
    title: "毕业设计：单用户多 session 逻辑归纳系统",
    excerpt: "归纳逻辑编程从正负例和背景知识里推出一阶逻辑规则，而不是黑箱模型。这个毕业设计从同一个人跨会话的行为里，自动归纳可以解释的 Horn 规则。软件著作权登记号：2022SR0189454。",
    image: "./works/work-08.jpg",
    links: [
      { name: "GitHub", href: "https://github.com/maya970/SessionILP2022-zhuanli" },
      { name: "静态展示页", href: "https://session-ilp-2022-zhuanli.vercel.app/" },
    ],
  },
];

const scroller = document.getElementById("scroller");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbTitle = document.getElementById("lbTitle");
const lbExcerpt = document.getElementById("lbExcerpt");
const lbClose = document.getElementById("lbClose");
const cursorGlow = document.getElementById("cursorGlow");
const depthVal = document.getElementById("depthVal");
const clockEl = document.getElementById("clock");

function pad(n) {
  return String(n).padStart(2, "0");
}

function tickClock() {
  const d = new Date();
  clockEl.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function renderCards() {
  scroller.innerHTML = "";
  POSTS.forEach((post) => {
    const card = document.createElement("div");
    card.className = "card";
    card.setAttribute("role", "button");
    card.tabIndex = 0;
    card.setAttribute("aria-label", `打开文章：${post.title}`);
    card.innerHTML = `
      <span class="card-index">${post.id}</span>
      <div class="card-inner">
        <img src="${post.image}" alt="" loading="lazy" decoding="async" />
      </div>
      <div class="card-label">${post.title}</div>
    `;
    card.addEventListener("click", () => openLightbox(post));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(post);
      }
    });
    scroller.appendChild(card);
  });
}

function openLightbox(post) {
  lbImg.src = post.image;
  lbImg.alt = post.title;
  lbTitle.textContent = post.title;
  lbExcerpt.textContent = post.excerpt;
  const links = document.getElementById("lbLinks");
  links.innerHTML = (post.links || [])
    .map((link) => `<a href="${link.href}" target="_blank" rel="noopener">${link.name}</a>`)
    .join("");
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lbClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  lbImg.removeAttribute("src");
}

lbClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});

document.addEventListener("mousemove", (e) => {
  cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

let depthRaf = 0;
function updateDepthFromScroll() {
  cancelAnimationFrame(depthRaf);
  depthRaf = requestAnimationFrame(() => {
    const el = scroller;
    const max = el.scrollWidth - el.clientWidth || 1;
    const t = el.scrollLeft / max;
    depthVal.textContent = (t * 1.2).toFixed(2);
  });
}

scroller.addEventListener("scroll", updateDepthFromScroll, { passive: true });

scroller.addEventListener(
  "wheel",
  (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.shiftKey) {
      e.preventDefault();
      scroller.scrollLeft += e.deltaY;
    }
  },
  { passive: false }
);

tickClock();
setInterval(tickClock, 1000);
renderCards();
updateDepthFromScroll();
