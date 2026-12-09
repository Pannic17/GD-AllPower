import source from "../../content/resource-gameplay.json";

export const resourceGameplay = source;
export interface PressureState {
  wanted: number;
  watch: number;
  activeCase: boolean;
}
const level = (value: number, max: number) =>
  Number.isFinite(value) ? Math.max(0, Math.min(max, Math.round(value))) : 0;

export function describePressure(state: PressureState) {
  const wanted = level(state.wanted, 5);
  const watch = level(state.watch, 4);
  return {
    wanted,
    watch,
    response: resourceGameplay.wantedLevels[wanted]!,
    political: resourceGameplay.watchLevels[watch]!,
    pursuit:
      wanted === 0
        ? "当前没有主动追捕；已有身份记录、政治关注和司法案件分别保留。"
        : "现场响应正在影响移动和行动。人物、车辆与地点的识别范围依具体现场记录。",
    investigation:
      watch === 0
        ? "没有已知迹象不等于确认无人调查；这里展示的是玩家能够掌握的信息。"
        : "已知调查迹象独立于通缉变化，公共建设和守法行为也可能受到政治关注。",
    judicial: state.activeCase
      ? "存在待处理案件：按具体指控、证据与程序推进，现场通缉归零不会自动撤案。"
      : "本示例没有已登记的待处理案件；不能据此推断所有机构都没有材料。",
    military:
      wanted === 5
        ? "这是特别警务状态。国民警卫队、联邦军事干预与R5仍需独立的剧情及权限条件。"
        : "现场警务等级不会自动决定革命路线或军队介入。",
  };
}
