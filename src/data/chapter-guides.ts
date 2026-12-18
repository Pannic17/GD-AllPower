import { archive } from "./archive";

export interface Reading {
  title: string;
  note: string;
  tasks: string[];
  sceneId?: string;
}
interface Node extends Reading {
  label: string;
  detail: string;
  person?: string;
}
interface Diagram {
  layout: "chain" | "network" | "compare" | "routes" | "endings";
  kind: string;
  title: string;
  hint: string;
  columns?: [string, string];
  nodes: Node[];
}
function node(
  label: string,
  detail: string,
  title: string,
  note: string,
  ids: string,
  options: Pick<Node, "person" | "sceneId"> = {},
): Node {
  return { label, detail, title, note, tasks: ids.split(" "), ...options };
}
export const guides: Record<string, Diagram> = {
  P: {
    layout: "chain",
    kind: "事件时间线",
    title: "谁能打开这扇校门？",
    hint: "沿着这四个时刻，看看谁能作决定。",
    nodes: [
      node(
        "录取信",
        "Vivian 抵达校门",
        "她已经被录取了",
        "妹妹带齐了文件。Simone 替她核对紧急联系人，连修理厂的电话都改对了。可录取信到了校门口，仍然换不来一个座位。",
        "M01",
        { person: "C14" },
      ),
      node(
        "警戒线",
        "州长拦住入口",
        "街上的人情在这里失效",
        "Whitmore 借州权之名挡在门口。Simone 找到熟悉的警察，对方却让她退后。她想带妹妹走，Vivian 坚持亲自去登记。",
        "M01",
        { person: "C33" },
      ),
      node(
        "新命令",
        "州武装让路",
        "同一支队伍，命令变了",
        "联邦介入后，Hargrove 手下的州武装必须服从新命令。州长退让，Vivian 终于能走进校园。她早已想好了宿舍里床该摆在哪儿。",
        "M01",
        { person: "C35" },
      ),
      node(
        "收音机",
        "总统遇刺",
        "下一次，谁会来开门？",
        "广播里传来 Kessler 遇刺的消息，Jefferson 继任。刚刚依靠联邦介入跨过门槛的一家人，开始担心这份保护能维持多久。",
        "M02",
        { person: "C26" },
      ),
    ],
  },
  I: {
    layout: "network",
    kind: "街区关系图",
    title: "Simone 怎样有了第一批伙伴？",
    hint: "点选人物，追踪一段关系从哪里开始。",
    nodes: [
      node(
        "Simone",
        "街头与家",
        "一把钥匙该交给谁？",
        "Simone 能靠个人关系摆平街头纠纷，也能出钱修房子。等人们真的住进来，问题变了。谁管账，谁排班，谁有权让下一位住户进门？",
        "M03 M10 M11",
        { person: "C05", sceneId: "M11" },
      ),
      node(
        "O'Connor",
        "街头伙伴",
        "从一起解围，到一起修房",
        "两人在西区的冲突中相识。O'Connor 被捕又获释，回来后仍是 Simone 身边能搭把手的人。咖啡馆散了，他们一起把桌椅搬进仓库。",
        "M03 M06 M11",
        { person: "C06" },
      ),
      node(
        "Clarence",
        "社区门路",
        "先有服务处，再有家族生意",
        "Simone 先找到 Clarence 的独立社区网络，才接触它与 Bellandi 家族的合作渠道。她也在这里遇到一位带着一袋计件票的女工代表。",
        "M04 M05",
        { person: "C59" },
      ),
      node(
        "Evelyn",
        "工友与住户",
        "留下凭据，保护名字",
        "女工们要追回欠薪，却不肯把所有人的住址交给老板。到了 Velvet，住户也要自己决定谁能看名单。两次争执把代表权带进了第一处互助住所。",
        "M05 M10 M11",
        { person: "C10" },
      ),
      node(
        "Vivian",
        "家人的去向",
        "饭桌上有两条未完的线索",
        "Vivian 看见 Isaiah 的医疗登记卡，Leon 则要去越南。接着 Marcus K 遇刺，Simone 在善后中认识 Trey 和 Robert。家庭的担忧和街上的政治开始相遇。",
        "M07 M08 M09",
        { person: "C14" },
      ),
    ],
  },
  II: {
    layout: "network",
    kind: "组织分工图",
    title: "四位领袖怎样共用一张餐桌？",
    hint: "点选一个人，看他与 Simone 怎样分工。",
    nodes: [
      node(
        "Simone",
        "行动与互助",
        "让纲领变成一顿早饭",
        "街头收入经 Simone 的手变成食材和诊所用品。Evelyn 坚持把备餐的人也记进名册。那张早餐中心合影，留下了组织运转所依靠的人。",
        "M16 M17 M18",
        { person: "C05", sceneId: "M17" },
      ),
      node(
        "Trey",
        "协调分歧",
        "空下来的那把椅子",
        "Trey 能让 Franklin 放慢扩建，也能说服 Ed 交出账目。等他被捕，大家还能一起喊出释放他的口号，却很难再找一个人调停争论。",
        "M12 M19 M20",
        { person: "C01", sceneId: "M20" },
      ),
      node(
        "Robert",
        "组织与动员",
        "把街头巡逻带到议会",
        "从写纲领到监督执法，Robert 要把行动变成能反复执行的安排。州政府提出限制法案，他组织抗议，地方行动登上全国新闻。",
        "M12 M13 M14 M15",
        { person: "C02", sceneId: "M15" },
      ),
      node(
        "Franklin",
        "社区建设",
        "新设施明天还能开门吗？",
        "Franklin 和 Simone 把钱投入食品、医疗与住房。多开一处服务点就多一份长期承诺。扩建计划最终也得拿到桌上，同掌握收入的人谈。",
        "M16 M17 M18 M19",
        { person: "C03" },
      ),
      node(
        "Ed",
        "地下收入",
        "钱从哪里来，谁能查账？",
        "Ed 能找到救急的钱。可当早餐与诊所都要靠这些收入，居民就有理由追问代价。Trey 主持的会议让大家暂时同意查账，把矛盾留在了组织内部。",
        "M16 M19",
        { person: "C04", sceneId: "M19" },
      ),
    ],
  },
  III: {
    layout: "chain",
    kind: "事件因果图",
    title: "一次袭击怎样牵连整片街区？",
    hint: "沿线回看行动、追诉和轰炸，区分每一步的责任。",
    nodes: [
      node(
        "权力交接",
        "Robert 接任",
        "空椅子仍在主持会议",
        "Trey 入狱后，Robert 要求提交账目。市长把改革带上谈判桌，军工订单却在另一边改变城市。Simone 得同时应付组织里的分歧和市政厅的条件。",
        "M21 M22 M23",
        { person: "C02" },
      ),
      node(
        "冲突升级",
        "罢工与遇刺",
        "请愿的人去了哪里？",
        "Vivian 正向 Caldwell 追问治疗记录，街头的市政工人也开始罢工。Kingwood 遇刺后，家属来找被拘留的人。Ed 认为继续等下去只会添上更多名字。",
        "M24 M25 M26 M27",
        { person: "C18", sceneId: "M26" },
      ),
      node(
        "警局遇袭",
        "Simone 与 Ed",
        "两个人作出的决定",
        "Robert 没有批准行动。Simone 仍交出值班工作，和 Ed 一起去了西区警察局。事后她没有让他独自担责，回到联络点时，那位母亲还在等。",
        "M27 M28",
        { person: "C05", sceneId: "M28" },
      ),
      node(
        "跨境追查",
        "Ed 流亡古巴",
        "从追查个人到追查关系网",
        "Leon 返乡，竞选中的 Robert F. Kessler 遇刺，Noland 胜选。警局案的新传票送到 Ed 手里。他出逃后，调查转向仍在城里的关系人。",
        "M29 M30 M31 M32",
        { person: "C04", sceneId: "M32" },
      ),
      node(
        "街区被毁",
        "Blackwood 遭轰炸",
        "一间厨房如何成了所谓据点",
        "庆典上刚刚由居民自己发言的街区，被 Black Winter 借追查联络网之名列为目标。联邦轰炸摧毁了早餐中心。警局案是借口，轰炸是另一次决定。",
        "M33 M34",
        { person: "C10", sceneId: "M34" },
      ),
    ],
  },
  IV: {
    layout: "compare",
    kind: "两本账",
    title: "谁得到了帮助，谁在付账？",
    hint: "逐行核对同一件事的两面。",
    columns: ["行动与承诺", "被忽略的代价"],
    nodes: [
      node(
        "救援车重新上路",
        "商户留下一张收据",
        "救援款的第一笔签名",
        "Evelyn 接替 Ed 进入中央，Simone 接手他的地下生意。商户要求她把名字描深一点，好让复写纸留下副本。Evelyn 随后划掉了“无偿捐赠”。",
        "M35 M36",
        { sceneId: "M36" },
      ),
      node(
        "联盟走出街区",
        "承诺失去担保人",
        "谁来兑现 Franklin 的承诺？",
        "Franklin 把不同社区和工人组织到一起。他遇害后，各方在葬礼上追问同一个问题。过去靠他个人信用维系的承诺，今后还有谁愿意认？",
        "M37 M38 M39",
        { sceneId: "M39" },
      ),
      node(
        "内部急于找出线人",
        "无辜者遇害",
        "怀疑被当成了证据",
        "线人恐慌中，一名无辜成员被杀。Harrington 借真实发生的命案追诉 Robert，组织失去了正常主持工作的人，真正的线人仍未被证实。",
        "M40 M41",
      ),
      node(
        "厨房照常开门",
        "西区商户开始求助",
        "同一笔钱出现在两本账上",
        "Evelyn 看到的是能维持多久的公共开支，Simone 看到的是地下收入。商户向 Ellis 和 Redmond 求助。Evelyn 要求举行公开听证，把两本账放到同一张桌上。",
        "M42 M43",
        { sceneId: "M43" },
      ),
      node(
        "声援者重新集结",
        "谁能替当事人发言？",
        "保护也要有边界",
        "Velvet 的居民要自主组织，北山大学枪击后，Vivian 又为被捕的 Audrey 动员声援。两边都需要援手，也都坚持保留自己发言和拒绝的权利。",
        "M44 M45 M46",
        { sceneId: "M46" },
      ),
    ],
  },
  V: {
    layout: "compare",
    kind: "路线对照",
    title: "谁来决定城市的下一步？",
    hint: "按议题对照两位创始人。",
    columns: ["Trey · 共同体", "Robert · 选举改革"],
    nodes: [
      node(
        "先恢复共同生活",
        "先恢复公开程序",
        "两人回来时，党已经变了",
        "Trey 出狱后看到开支和投诉，访华时考察学校与集体经济。回国驱逐 Ed 后，Robert 经历了又一次入狱与获释，回来时领导层已围绕 Trey 重组。",
        "M47 M48 M49 M50",
      ),
      node(
        "居民直接管理设施",
        "用选票取得市政权力",
        "两条路都指向一座城市",
        "Trey 希望居民直接掌握住房、生产与医疗。Robert 主张用选举进入市政体系，再以公开程序限制权力。真正的分歧在于先把决定权放在哪里。",
        "M48 M51",
      ),
      node(
        "住户能否自选代表？",
        "资金能否公开审查？",
        "台下的两道追问",
        "Evelyn 要求住户自己选出代表，Simone 要求查清地下收入。不论哪一方获胜，居民都得知道谁替他们投票，又是谁在为项目付钱。",
        "M47 M49 M51",
        { sceneId: "M49" },
      ),
      node(
        "大会采纳共同体方向",
        "提案落败，仍然留城",
        "会议结束之后",
        "Robert 收起文件，退出核心决策，开始整理旧报纸和会议记录。他仍住在新迦太基。离开领导层和离开这座城市，是两件发生在不同时间的事。",
        "M51 M52",
        { sceneId: "M52" },
      ),
    ],
  },
  VI: {
    layout: "compare",
    kind: "证据对照",
    title: "档案能证明到哪一步？",
    hint: "选择一组材料，分清已知事实和仍待回答的问题。",
    columns: ["已经确认", "仍需追问"],
    nodes: [
      node(
        "居民议会成立",
        "谁有表决权？",
        "从住进来，到能投票",
        "共同体把住房、医疗和合作经济带到更多街区。Evelyn 再次提出早年互助住所的难题。公开支持平等之后，谁有资格选代表，谁的票真的算数？",
        "M53 M54",
        { sceneId: "M54" },
      ),
      node(
        "患者长期缺少治疗",
        "谁能公开病历？",
        "治疗记录里的空白",
        "Vivian、Peter 和 Jane 用幸存者证词与研究记录相互印证，揭露的是隐瞒和长期不给予有效治疗。患者怎样讲述自己的经历，要由他们本人决定。",
        "M55",
      ),
      node(
        "线人身份得到证实",
        "证据该交给谁？",
        "朋友与线人是同一个人",
        "到 M56，档案才把 O'Connor 的身份与 Franklin 遇害联系起来。下一步，Simone 要分别面对两件事，如何处理这段友谊，以及怎样处置证据。",
        "M56 M57",
      ),
      node(
        "多方干预相互关联",
        "授权来自哪一级？",
        "有联系，还不能画出完整命令链",
        "Black Winter 档案把调查阻挠、渗透和 Blackwood 行动放在了一起。总统知道多少、军事命令经过谁授权，现有证据都没有给出完整答案。",
        "M58",
      ),
    ],
  },
  VII: {
    layout: "routes",
    kind: "终章分流图",
    title: "五条路，分别走到哪里？",
    hint: "选一条路线，下面的分支图和插图会同步切换。",
    nodes: archive.routes.map((r) => ({
      label: r.title,
      detail: r.peak,
      title: r.peak,
      note: r.summary,
      tasks: r.missionIds,
    })),
  },
  E: {
    layout: "endings",
    kind: "尾声组合",
    title: "幸存之后，Simone 怎样生活？",
    hint: "分别选读法律处境与社会身份。这里只预览可能性，不判定解锁条件。",
    nodes: [
      node(
        "逃亡",
        "仍被通缉",
        "逃亡者",
        "通缉令让她回到地下。下一步能否脱身，还要看此后的案件进展。",
        "E02",
      ),
      node(
        "服刑",
        "出狱返城",
        "铁窗岁月",
        "她在狱中得知组织分裂。等她获释时，熟悉的街区已有新的规矩。",
        "E03",
      ),
      node(
        "特赦",
        "政治和解",
        "被特赦者",
        "政治和解让她获得特赦。谁为她说过话，以及她欠下了什么，仍会影响以后的选择。",
        "E04",
      ),
      node(
        "未定罪",
        "指控未成立",
        "无罪释放",
        "指控被撤销或未能定罪。法律程序结束了，街坊对往事的判断仍然各不相同。",
        "E05",
      ),
      node(
        "权力掮客",
        "独立参与政商网络",
        "权力掮客",
        "她可以用积累的人脉参与 Bellandi 的政商合作，作为独立掮客保留地下影响力。",
        "E06",
      ),
      node(
        "独立生活",
        "重新安排工作与住处",
        "幸存者",
        "她可以靠自己的工作安顿下来，继续帮助熟人，又不让新的组织替她规定身份。",
        "E07",
      ),
    ],
  },
};
