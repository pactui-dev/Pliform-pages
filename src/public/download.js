/** Puts the way that fits this computer first in sight. Nothing is sent anywhere. */
const agent = navigator.userAgent;
const phone = /Android|iPhone|iPad|Mobile/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);
const here = phone ? "phone" : /Windows/.test(agent) ? "windows" : /Macintosh/.test(agent) ? "mac" : /Linux/.test(agent) ? "linux" : null;
const words = {
  windows: "你正在用 Windows，用 Windows 安裝檔最簡單。",
  linux: "你正在用 Linux，用 Linux 壓縮檔最簡單。",
  mac: "你正在用 Mac，目前還沒有 macOS 的安裝檔。",
  phone: "你正在用手機或平板。主機要裝在電腦上，請用電腦打開這一頁。",
};
const line = document.querySelector("#here");
if (here && line) {
  line.textContent = words[here];
  line.hidden = false;
  const way = document.querySelector(`[data-for="${here}"]`);
  if (way) {
    way.dataset.fits = "";
    way.querySelector("details").open = true;
  }
}
