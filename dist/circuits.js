// Steps are explanatory stops: parallel branches and feedback are identified in the text.
// Affected steps describe the predicted change, not necessarily total loss of activity.
window.CIRCUITS = [
  {
    id: "withdrawal", title: "碰到热杯，手怎样缩回？", en: "Withdrawal & pain", category: "保护性反射",
    intro: "右手碰到烫杯沿。把手撤开的回路，和让你指出烫在何处的回路，在颈髓就分了家。",
    regions: ["spinal", "thalamus", "parietal"],
    edges: [[0, 1], [0, 2], [2, 3]],
    steps: [
      {title: "热刺激进入右侧颈髓", text: "足以伤害组织的热刺激激活皮肤游离神经末梢。初级感觉神经元的胞体在背根神经节，中央突经右侧背根进入颈髓后角。", regions: ["spinal"]},
      {title: "局部分支让右手撤离", text: "脊髓中间神经元组织多突触反射，招募有助于撤手的肌群，同时抑制与撤离动作相拮抗的肌群。前角运动神经元经外周神经驱动肌肉。", regions: ["spinal"]},
      {title: "上行分支越过中线", text: "另一批后角神经元把伤害性信息送往脑。许多轴突在进入节段附近交叉，沿左侧前外侧系统上行。这一支与局部撤手支并行。", regions: ["spinal", "thalamus"]},
      {title: "定位到右手", text: "部分信息经左侧丘脑到达躯体感觉皮层，参与判断刺激的位置与强度。痛苦和不愉快的体验还涉及岛叶、扣带等分布网络。", regions: ["thalamus", "parietal"]}
    ],
    lesions: [
      {name: "左侧高颈髓前外侧束受损", at: 2, affected: [2,3], effect: "右手输入在交叉后上行受阻。右手对有害热刺激的辨别可减弱。", spared: "右手撤离所需的局部颈髓回路仍可工作。", why: "假设病灶位于手部感觉纤维交叉平面以上，且局限于左侧上行束。"},
      {name: "右侧撤手肌群的运动输出受损", at: 1, affected: [1], effect: "相关肌肉无力，撤手动作减弱。", spared: "来自右手的伤害性输入仍能上行，人仍可感觉烫。", why: "此处只改变相应运动神经元或其轴突，并假设感觉纤维完整。"}
    ],
    limit: "步骤按分支讲解。撤手动作与意识到烫的实际先后受刺激和测量方式影响。单束受损也不能推出痛觉完全消失。",
    sources: [{label: "Purves 等 · 屈曲反射回路", url: "https://www.ncbi.nlm.nih.gov/books/NBK11091/"},{label: "Purves 等 · 脊髓丘脑束", url: "https://www.ncbi.nlm.nih.gov/books/NBK10967/"}]
  },
  {
    id: "pupil", title: "照亮一只眼，为什么两眼都缩瞳？", en: "Pupillary light reflex", category: "脑干反射",
    intro: "把窄光束照向右眼，同时观察两眼。交换照光侧，便能区分光信号传入受阻和右侧缩瞳输出受阻。",
    regions: ["midbrain"],
    edges: [[0, 1], [1, 2], [1, 3]],
    steps: [
      {title: "右眼送出亮度信号", text: "右视网膜神经节细胞的轴突组成视神经。部分光信息在视束处分出，投向中脑顶盖前区。", regions: ["midbrain"]},
      {title: "中脑把信息分送两侧", text: "顶盖前区向双侧动眼神经副核的节前副交感神经元投射。因此单眼照光可以同时启动左右两侧传出通路。", regions: ["midbrain"]},
      {title: "右瞳孔直接收缩", text: "右侧节前纤维随动眼神经到睫状神经节。节后纤维通过睫状短神经，使右眼瞳孔括约肌收缩。", regions: ["midbrain"]},
      {title: "左瞳孔同步收缩", text: "左侧沿同类副交感通路驱动左眼括约肌，形成间接对光反射。左右输出并行；换照左眼，健全时双眼也都收缩。", regions: ["midbrain"]}
    ],
    lesions: [
      {name: "右视神经完全中断", at: 0, affected: [0,1,2,3], effect: "照右眼时双眼都没有由这束光引起的缩瞳。", spared: "换照左眼，左右瞳孔都能收缩。", why: "右侧传入中断，双侧中脑到瞳孔的输出仍然完整。"},
      {name: "右侧缩瞳传出支完全中断", at: 2, affected: [2], effect: "照右眼或左眼时，右瞳孔均不随光收缩。", spared: "两种照法都能让左瞳孔收缩。", why: "右眼入光信号仍可进入中脑。受损段位于左右输出分开之后。"}
    ],
    limit: "模型设定单一分支完全中断、光束只刺激一眼。临床常见的部分传入障碍会表现为双眼反应强弱随照光侧变化。",
    sources: [{label: "UTHealth · 眼球运动与瞳孔反射", url: "https://nba.uth.tmc.edu/neuroscience/m/s3/chapter07.html"},{label: "Stanford Medicine 25 · 瞳孔检查", url: "https://stanfordmedicine25.stanford.edu/the25/pupillary.html"}]
  },
  {
    id: "touch", title: "闭上眼，右手能摸出钥匙吗？", en: "Discriminative touch", category: "感觉辨认",
    intro: "从钥匙的齿纹、宽度和方向认出它，至少要完成两件事：把精细触觉送上去，再把特征合成一件熟悉的东西。",
    regions: ["spinal", "medulla", "thalamus", "parietal"],
    edges: [[0, 1], [1, 2], [2, 3]],
    steps: [
      {title: "右手探索钥匙边缘", text: "手指移动带来不断变化的皮肤形变。机械感受器和本体感受器共同提供齿纹、指间距及手指位置的信息。", regions: []},
      {title: "在右侧后索上行", text: "来自右上肢的许多大直径感觉纤维沿右侧楔束上行，在延髓楔束核换元。此时，这条通路尚未交叉。", regions: ["spinal", "medulla"]},
      {title: "交叉后抵达左侧丘脑", text: "楔束核轴突以内弓状纤维越过中线，形成左侧内侧丘系，投向丘脑腹后外侧核。", regions: ["medulla", "thalamus"]},
      {title: "从局部特征认出物体", text: "丘脑投射到左侧初级躯体感觉皮层。体感联合区整合形状、质地和手的位置，结合既有物体知识，完成触觉辨认。", regions: ["thalamus", "parietal"]}
    ],
    lesions: [
      {name: "右侧颈髓楔束受损", at: 1, affected: [1,2,3], effect: "右手振动觉、位置觉及精细触觉可受损，仅凭触摸认出钥匙变难。", spared: "右手痛温觉可相对保留。", why: "病灶位于后索纤维交叉前。痛温觉主要沿脊髓前外侧系统传导。"},
      {name: "左顶叶体感联合区受损", at: 3, affected: [3], effect: "右手可以报告碰到了东西，却可能辨认不出掌中的钥匙。", spared: "在本例中，基本触觉、手指运动、视觉辨认与说出名称的能力保留。", why: "认物需要整合基本感觉。只有排除初级感觉缺失、语言等因素后，才适合称为触觉失认。"}
    ],
    limit: "左右推演限定于右手、后索–内侧丘系及优势对侧投射。日常认物还利用手的探索动作和分布在多处的物体知识。",
    sources: [{label: "Purves 等 · 后索–内侧丘系", url: "https://www.ncbi.nlm.nih.gov/books/NBK11142/"},{label: "StatPearls · 立体觉与触觉辨认", url: "https://www.ncbi.nlm.nih.gov/books/NBK556003/"}]
  },
  {
    id: "initiate", title: "想扣上纽扣，动作如何启动？", en: "Basal ganglia & movement", category: "动作选择",
    intro: "两个人都扣得很慢。一个动作幅度越做越小，另一个右手确实无力。分别改变调节回路和下行运动束，看看差别。",
    regions: ["frontal", "basal", "midbrain", "thalamus", "medulla", "spinal"],
    edges: [[0, 1], [2, 1], [1, 3], [3, 0], [0, 4]],
    steps: [
      {title: "皮层准备动作", text: "额叶运动相关区参与准备指尖的动作序列，并向纹状体发出兴奋性投射。皮层与基底节、丘脑之间持续交换信息。", regions: ["frontal", "basal"]},
      {title: "两条调节支路并行", text: "经典直接通路中，纹状体抑制苍白球内节等输出核，减轻它们对丘脑的持续抑制。间接通路经苍白球外节、丘脑底核，可增强输出核的抑制作用。", regions: ["basal", "thalamus"]},
      {title: "多巴胺改变两支的响应", text: "中脑黑质致密部投射到纹状体。经典模型中，多巴胺对以 D1、D2 受体为主的两类投射神经元作用不同，调节动作的速度、幅度与发起概率。", regions: ["midbrain", "basal"]},
      {title: "丘脑反馈到额叶", text: "运动丘脑把基底节输出带回皮层，参与调节正在准备和执行的动作。这是回到皮层的环路；上两步可以同时发生。", regions: ["thalamus", "frontal"]},
      {title: "指令沿皮质脊髓束下行", text: "左侧运动皮层的下行纤维大多在延髓锥体交叉，进入右侧脊髓。颈髓运动回路与外周神经协同驱动右手精细动作。", regions: ["frontal", "medulla", "spinal"]}
    ],
    lesions: [
      {name: "黑质–纹状体多巴胺输入减少", at: 2, affected: [1,2,3,4], effect: "反复捏合拇指与食指时，可见动作缓慢、幅度递减，发起动作也可能更困难。", spared: "下行束与肌肉仍可传递和执行指令，单次用力的肌力可相对保留。", why: "改变的是动作调节。黑质致密部多巴胺神经元退变是帕金森病运动症状的重要机制之一。"},
      {name: "左侧内囊皮质脊髓纤维受损", at: 4, affected: [4], effect: "右手可出现无力和分离手指动作困难，即使动机和动作计划完整也难以执行。", spared: "本模型中的黑质–纹状体调节和运动意图保留。", why: "病灶位于延髓锥体交叉上方，影响主要对侧肢体的下行指令。"}
    ],
    limit: "直接、间接通路会共同活动。经典方向模型省略超直接通路、振荡、学习及细胞亚群，无法单独解释震颤或预测个体症状。",
    sources: [{label: "Purves 等 · 基底节对运动的调节", url: "https://www.ncbi.nlm.nih.gov/books/NBK10868/"},{label: "综述 · 基底节回路及疾病", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6039104/"},{label: "StatPearls · 锥体束与交叉", url: "https://www.ncbi.nlm.nih.gov/books/NBK545314/"}]
  },
  {
    id: "reach", title: "杯子就在眼前，手为何伸过头？", en: "Cerebellar coordination", category: "运动校准",
    intro: "右手伸向杯柄。握力充足，也看得清目标，最后几厘米仍可能偏离。试着分别改变运动校准和位置反馈。",
    regions: ["frontal", "pons", "cerebellum", "spinal", "medulla", "thalamus"],
    edges: [[0, 2], [1, 2], [2, 3], [3, 1]],
    steps: [
      {title: "动作计划传向小脑", text: "额叶等皮层的活动经脑桥核传向对侧小脑。左侧大脑皮层参与控制右手，同时向右侧小脑提供与这次动作有关的信息。", regions: ["frontal", "pons", "cerebellum"]},
      {title: "获取手臂实际状态", text: "来自右上肢的本体感觉信息可经副楔束核及楔小脑束到达右小脑。持续的感觉反馈与上一步的计划信息汇合。", regions: ["spinal", "medulla", "cerebellum"]},
      {title: "校准动作的时序和幅度", text: "小脑回路利用预期与实际产生的感觉信息，调整不同肌群的用力时机。这样的校准帮助指尖在接近杯柄时及时减速。", regions: ["cerebellum"]},
      {title: "校正影响下一段动作", text: "右侧小脑深部核团的部分输出交叉，经左侧丘脑回到运动皮层，影响驱动右臂的后续指令。新的手臂位置又带来反馈。", regions: ["cerebellum", "thalamus", "frontal"]}
    ],
    lesions: [
      {name: "右小脑半球肢体协调区受损", at: 2, affected: [2,3], effect: "右手可能越过或够不到目标，反复校正，靠近杯柄时出现意向性震颤。睁眼也可观察到偏差。", spared: "能够发起伸手，单次肌力和基本感觉可相对保留。", why: "小脑对一侧肢体的协调主要表现于同侧。测距不准既可以过量，也可以不足。"},
      {name: "右上肢大纤维本体感觉输入减弱", at: 1, affected: [1,2,3], effect: "右手位置估计失准，移开视线后伸手误差常更明显。", spared: "视觉反馈可部分补偿，小脑本身及肌肉的力量可保持。", why: "假设选择性削弱右上肢周围本体感觉输入，传到小脑及意识感觉系统的位置信息一同减少。"}
    ],
    limit: "动作校准是分布式的。此处展示皮层–脑桥–小脑和小脑–丘脑–皮层两段，以及一条上肢本体感觉支路。",
    sources: [{label: "Purves 等 · 小脑回路与进行中的运动", url: "https://www.ncbi.nlm.nih.gov/books/NBK10840/"},{label: "Purves 等 · 小脑损伤的后果", url: "https://www.ncbi.nlm.nih.gov/books/NBK10942/"},{label: "UTHealth · 上下肢传入小脑的通路", url: "https://nba.uth.tmc.edu/neuroanatomy/L3/Lab03p15_index.html"},{label: "临床综述 · 区分感觉性与小脑性共济失调", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8046926/"}]
  },
  {
    id: "memory", title: "记得一句话，也记得谁说的吗？", en: "Episodic memory", category: "学习与记忆",
    intro: "昨天在车站，有人告诉你一家书店的地址。今天有三个不同的问题：地址是什么、谁告诉你的、当时你们在哪儿？",
    regions: ["temporal", "hippocampus", "frontal", "occipital"],
    edges: [[0, 1], [1, 2], [2, 3], [3, 2]],
    steps: [
      {title: "感知人物、声音与场景", text: "视觉、听觉及联合皮层分别处理面孔、话音和环境，产生分布在不同区域的表征。理解那句话已经可以发生在当下。", regions: ["occipital", "temporal"]},
      {title: "把细节联结成经历", text: "物体、情境等信息经内侧颞叶皮层和内嗅皮层与海马交互。海马参与快速建立人物、地点及内容之间的关系。", regions: ["temporal", "hippocampus"]},
      {title: "用部分线索重建情景", text: "隔天再次听见书店名字，这条线索可能引出车站和说话人的记忆。海马与相关皮层协作，使部分先前活动模式重新出现。", regions: ["hippocampus", "temporal"]},
      {title: "判断消息来源", text: "觉得书店名字耳熟，和能够报告谁提供地址，可以分开。前额叶等区域参与有目标地检索与核对线索，从相似经历中判断来源。", regions: ["frontal", "hippocampus"]}
    ],
    lesions: [
      {name: "双侧海马系统严重受损", at: 1, affected: [1,2,3], effect: "当场还能交谈，分心或经过延迟后，却很难完整回忆新发生的这次相遇。", spared: "简单信息的短时保持、既有词义及某些新技能的练习收益可相对保留。", why: "新情景的快速联结与短时复述、逐次习得技能依赖的回路只有部分重叠。"},
      {name: "前额叶来源监控受损", at: 3, affected: [3], effect: "可能记得地址，却混淆是朋友告诉自己的，还是自己在网上见过。", spared: "对内容本身的回忆或辨认可比对来源的判断更好。", why: "当几个来源都很合理时，检索和核对上下文的要求更高。"}
    ],
    limit: "省略睡眠、长期巩固和情绪等影响。经典病例 H.M. 的手术涉及多处内侧颞叶结构，从该病例无法把全部现象归给单一海马亚区。",
    sources: [{label: "综述 · 内侧颞叶与情景记忆", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3227798/"},{label: "Squire · H.M. 留给神经科学的证据", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2649674/"},{label: "Janowsky 等 · 额叶损伤与来源记忆", url: "https://pubmed.ncbi.nlm.nih.gov/2797412/"}]
  },
  {
    id: "pressure", title: "站起来的几秒，血压怎样稳住？", en: "Arterial baroreflex", category: "自主稳态",
    intro: "从卧位站起，重力使部分血液移向下身。把注意力放到最初数秒，看看一次压力下降如何触发反向校正。",
    regions: ["medulla", "spinal"],
    edges: [[0, 1], [1, 2], [2, 3], [3, 0]],
    steps: [
      {title: "感受器随降压而减频", text: "回心血量短暂减少，搏出量随之下降。若动脉压下降，颈动脉窦与主动脉弓管壁受到的牵张减小，压力感受器的放电也减少。", regions: []},
      {title: "延髓收到传入变化", text: "颈动脉窦信号经舌咽神经，主动脉弓信号经迷走神经，到达延髓孤束核。进入中枢的压力信号减弱。", regions: ["medulla"]},
      {title: "交感增强，迷走减弱", text: "孤束核驱动减弱，经尾侧腹外侧延髓产生的抑制减少，头端腹外侧延髓得以增强交感驱动。心脏迷走活动同时减弱。", regions: ["medulla", "spinal"]},
      {title: "心脏和血管稳住压力", text: "在这一情境中，心率加快，交感输出也促进心肌收缩与血管收缩。压力回升让感受器重新增加放电，从而限制校正的幅度。", regions: ["medulla", "spinal"]}
    ],
    lesions: [
      {name: "动脉压力传入严重受损", at: 1, affected: [1,2,3], effect: "血压波动对自主输出调节的约束减弱，可出现明显血压波动，有些人站立时易低血压。", spared: "交感传出支仍可被精神应激调动，甚至出现显著升压。", why: "中枢接收不到可靠的压力变化，其他激活交感系统的输入仍可到达。"},
      {name: "血管交感缩血管输出减弱", at: 3, affected: [3], effect: "站立时外周阻力难以充分增加，血压恢复可能不足，出现头晕。", spared: "按本例设定，压力传入和心脏支完整，心率仍可能代偿性上升。", why: "感受器可以发现压力下降，但发往血管的校正难以充分执行。"}
    ],
    limit: "模型观察秒级反射。肌肉泵、血容量、药物、心脏功能及较慢的内分泌调节都会改变实际读数，一次站立血压不能定位病灶。",
    sources: [{label: "StatPearls · 压力感受器生理", url: "https://www.ncbi.nlm.nih.gov/books/NBK538172/"},{label: "综述 · 中枢与外周血压控制", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9917827/"},{label: "Biaggioni 等 · 压力反射传入衰竭", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8761245/"}]
  }
];
