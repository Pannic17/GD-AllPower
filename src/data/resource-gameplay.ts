import source from "../../content/resource-gameplay.json";

export const resourceGameplay = source;
export interface PressureState {
  wanted: number;
  watch: number;
}
const level = (value: number, max: number, min = 0) =>
  Number.isFinite(value)
    ? Math.max(min, Math.min(max, Math.round(value)))
    : min;

export function describePressure(state: PressureState) {
  const wanted = level(state.wanted, 5);
  const watch = level(state.watch, 5, 1);
  return {
    wanted,
    watch,
    response: resourceGameplay.wantedLevels[wanted]!,
    political: resourceGameplay.watchLevels[watch - 1]!,
    pursuit:
      wanted === 0
        ? "当前没有主动追捕，也不保留本次行动的犯罪记录。已经增加的政治监视与声望变化继续存在。"
        : "通缉是现场行为的即时反馈。脱离追捕后星级清零，不生成长期犯罪记录。",
    investigation:
      watch === 1
        ? "1级是监视基础状态，不保证无人调查；这里展示的是玩家能够掌握的信息。"
        : "已知调查迹象独立于通缉变化，公共建设和守法行为也可能受到政治关注。",
    criminalRecord: "采用GTA式即时通缉：追捕结束后清零，不生成或保留犯罪记录。",
    surveillanceImpact:
      wanted >= 4
        ? "4—5星事件会推动监视上升；此处只展示影响说明，不改动手选的监视等级。"
        : "0—3星不会由通缉星级直接触发高星监视推动。政治活动仍按监视系统分别判断。",
    reputationImpact:
      wanted >= 1 && wanted <= 3
        ? "1—3星对当地声望有极轻微负面影响，权重很小，不等于下降一整级；此处不改动声望读数。"
        : wanted === 0
          ? "当前没有通缉带来的低星声望影响。"
          : "高星事件的声望后果取决于具体行为及居民经历；不额外假定固定的整级扣分。",
    military:
      wanted === 5
        ? "这是特别警务状态。国民警卫队、联邦军事干预与R5仍需独立的剧情及权限条件。"
        : "现场警务等级不会自动决定革命路线或军队介入。",
  };
}
