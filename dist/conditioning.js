// Bechara et al. (1995), observed human lesion dissociation.
window.CIRCUITS.push({
 id:"conditioning",title:"记住了线索，身体也学会了吗？",en:"Two measures of learning",category:"情绪学习",
 intro:"一种颜色总与响声相伴。学习结束后，研究者问受试者哪种颜色预示响声，同时记录皮肤电反应。两种测量有时给出不同答案。",
 regions:["occipital","temporal","hippocampus","amygdala"],edges:[[0,1],[0,2]],
 steps:[
 {title:"看见颜色，听到响声",text:"实验让一个原本中性的视觉线索反复与突发响声配对。随后可以用线索单独出现时的反应来考察学到了什么。",regions:["occipital","temporal"]},
 {title:"说出配对关系",text:"研究者询问哪种刺激曾与响声相伴。回答依赖能明确提取的事实知识，本例考察海马系统损伤如何改变这项成绩。",regions:["hippocampus"]},
 {title:"记录条件性皮肤电反应",text:"交感神经调节汗腺活动，使皮肤电导发生变化。原研究测量与线索配对有关的条件性反应，并将它与口头报告独立判读。",regions:["amygdala"]}
 ],lesions:[
 {name:"双侧杏仁核选择性损伤案例",at:2,affected:[2],effect:"原研究中的这名患者没有获得可测的条件性自主反应。",spared:"能说出哪个线索与响声配过对。",why:"患者完成了同一学习任务，配对知识与自主反应分别计分。"},
 {name:"双侧海马选择性损伤案例",at:1,affected:[1],effect:"原研究中的这名患者未能明确报告配对事实。",spared:"仍获得了条件性自主反应。",why:"选择另一处病灶，两个指标出现了相反的组合。两种选择性损害合起来构成双重分离。"}],
 limit:"图中的分支代表两项测量。研究来自少数病损个案，皮肤电反映自主唤醒，单靠这个信号无法判定一个人的主观恐惧程度。",
 sources:[{label:"Bechara 等，Science（1995）· 人类条件作用与事实知识的双重分离",url:"https://pubmed.ncbi.nlm.nih.gov/7652558/"}]
});
