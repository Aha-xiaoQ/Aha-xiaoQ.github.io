globalThis.SITE_TAXONOMY = {
  primaryType: ["project", "game"],
  lifecycleStatus: ["planned", "active", "released", "archived"],
  visibility: ["public", "local-only", "draft"],
  accessMode: ["online", "local", "video", "unavailable"],
  noteType: ["build-log", "article", "video", "release"],
  gameCategories: [
    { id: "action-duel", label: "三维动作", description: "锁定对手，在三维场地中移动、出刀和弹反。" },
    { id: "voxel-exploration", label: "体素探索", description: "第一人称体素世界，重点是探索、采集与战斗。" },
    { id: "top-down-action", label: "俯视动作", description: "从上方俯瞰战场，移动、跳跃并守住目标。" },
    { id: "side-scrolling", label: "横版闯关", description: "横向关卡节奏，重点是跳跃、道具与敌人反馈。" }
  ],
  tags: ["本地试玩", "浏览器游戏", "体素探索", "第一人称", "横版闯关", "像素平台"]
};
