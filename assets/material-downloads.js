(() => {
  const storage = "https://raw.githubusercontent.com/Aha-xiaoQ/site-downloads/";
  document.addEventListener("click", async (event) => {
    const link = event.target.closest?.("a[download]");
    if (!link || !link.href.startsWith(storage) || event.defaultPrevented ||
        event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.getAttribute("aria-busy") === "true") return;
    const url = link.href;
    const filename = link.download || decodeURIComponent(new URL(url).pathname.split("/").pop());
    link.setAttribute("aria-busy", "true");
    try {
      const response = await fetch(url, {credentials: "omit"});
      if (!response.ok) throw new Error(response.statusText);
      const objectURL = URL.createObjectURL(await response.blob());
      const save = document.createElement("a");
      save.href = objectURL;
      save.download = filename;
      document.body.append(save);
      save.click();
      save.remove();
      setTimeout(() => URL.revokeObjectURL(objectURL), 60000);
    } catch {
      location.assign(url);
    } finally {
      link.removeAttribute("aria-busy");
    }
  });
})();
