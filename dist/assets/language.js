(()=>{
 'use strict';
 const pairs=[
["LEVEL DESIGN","关卡设计"],["PROCEDURAL LEVEL DESIGN","关卡生成设计"],
["PIXEL ART","像素美术"],
["MIDI LEVEL GENERATION","MIDI 关卡生成"],
["A rhythm game that turns MIDI into levels.","一款用 MIDI 谱面自动生成关卡的节奏游戏。"],
["I worked on level design, drew the tavern in code and built a preview that shows how each MIDI track shapes the course.","我参与了关卡设计，用代码绘制酒馆，还做了一个预览界面，可以对照 MIDI 音轨看关卡是怎么生成的。"],
["Play Slime Pub ↗","在线试玩 ↗"],["Enlarge chart ↗","放大谱面 ↗"],
["How a song becomes a level","一首歌怎么变成一关"],
["We used AI tools to help build the music analyser. It finds the beat, picks out drums and melody, and measures when each note starts and how long it lasts.","我们用 AI 辅助开发了音乐识别工具。它先找到节拍，再分辨鼓点和旋律，记录每个音从哪一拍开始、持续多久。"],
["The generator sorts notes into six MIDI tracks, one per obstacle type. Godot places each obstacle at the corresponding beat. In my preview you can see short notes turn into steps and long notes stretch into glide paths.","程序按机关类型把音符分到六条 MIDI 音轨，Godot 再按节拍摆放机关。在我做的预览里，能对照着看短音怎么排成台阶，长音怎么铺成滑翔路线。"],
["Depth in a pixel world","像素画里的纵深"],
["We built the platforms and pillars from 3D blocks in Godot, then used a shader to draw pixel outlines and break smooth shading into bands. As the camera moves, the edges stay crisp and you can still see the sides of the platforms.","我们在 Godot 里用代码搭出 3D 平台和石柱，再用着色器描边，把连续的明暗压成几档色块。镜头横移时，能看到平台的侧面和远近变化，画面依然像一幅像素画。"],
["Drawing the tavern in code","用代码画酒馆"],
["I drew the bartender, counter and record player on separate layers using rectangles and ellipses. A strip of light along the counter and a shadow under the record player give the flat shapes depth.","我用矩形和椭圆分层画出酒保、吧台和唱片机。在台面边缘加一道亮线，再给唱片机底下压一层阴影，平面的像素块就有了伪 3D 的厚度。"],
["The Slime Pub title screen with the bartender behind the counter.","《Slime Pub》标题画面，蓝色酒保站在吧台后。"],
["The generated course and six MIDI tracks for Bubblegum Boing.","《Bubblegum Boing》的关卡预览与六条 MIDI 音轨。"],
["A pink slime approaching closing pillars in the first level.","第一关里，粉色史莱姆即将穿过开合石柱。"],
["A slime jumping between icy platforms in the second level.","第二关里，史莱姆在冰面平台之间跳跃。"],
["The bartender, a pink slime and the record player in the tavern.","酒馆里的酒保、粉色史莱姆和唱片机。"],
["AI Short Drama","AI 短剧"],
["Unreal Engine-Horror Lighting Practice","Unreal Engine 恐怖场景灯光练习"],
["A horror lighting study in Unreal Engine, using saturated reds and hard shadows to build tension.","在 Unreal Engine 中进行的恐怖场景灯光练习，用高饱和红光和硬边阴影营造紧张感。"],
["LIGHTING","灯光设计"],["UNREAL ENGINE","Unreal Engine"],
["A dark portrait hall lit by a low amber light.","低处的琥珀色灯光照亮昏暗的肖像画大厅。"],
["An Unreal Engine viewport of a red-lit stair landing.","Unreal Engine 视口中的红光楼梯平台。"],
["An Unreal Engine viewport showing lights and camera guides in the stairwell.","Unreal Engine 视口中的楼梯间灯光与摄影机辅助线。"],
["Films","短剧作品"],["Work 01","作品 01"],["Work 02","作品 02"],
["Landscape","横屏"],["Portrait","竖屏"],["Selected","当前播放项"],["Download video","下载视频"],
["I designed a workflow for the company to generate images in a consistent visual style and built a video generation skill based on Seedance 2.0–2.5 prompt templates.","为公司设计统一画风的生图流程，并基于 Seedance 2.0–2.5 提示词模板开发视频生成 Skill。"],
["VISUAL DEVELOPMENT","视觉开发"],
["AI VIDEO","AI 视频"],
["An environmental nonprofit brand raising awareness of the harms of microplastics.","一个旨在让公众了解微塑料危害的环保公益品牌。"],
["ReHeaven uses a monochrome visual identity, illustrations and packaging to make the harms of microplastics more visible.","ReHeaven 通过黑白视觉识别、插画与包装设计，让微塑料的危害更直观可见。"],
["ENVIRONMENTAL BRAND","环保公益品牌"],
["THE VISUAL IDENTITY","01 / 视觉识别"],
["A language built from letterforms.","以字形构建视觉语言。"],
["INTO THE CITY","02 / 走进城市"],
["Made to be seen.","让设计被看见。"],
["THE SYSTEM IN MOTION","03 / 跨屏幕视觉系统"],
["One language. Multiple screens.","同一种语言，连接多个屏幕。"],
["THE DIGITAL EXTENSION","04 / 数字延伸"],
["From print to interaction.","从印刷走向交互。"],
["THE IDENTITY KEEPS MOVING","05 / 持续变化的识别"],
["One identity. Changing voices.","统一的识别，不同的声音。"],
 ['WORK','作品'],['ABOUT','关于'],['CONTACT','联系'],['Close contact card','关闭联系名片'],['China','中国'],['UK','英国'],['Email','邮箱'],['Menu','菜单'],['Visual / Multimedia','视觉 / 多媒体'],['Beijing / London / Hong Kong','北京 / 伦敦 / 香港'],['For inquiries','项目咨询'],['Portfolio navigation','作品集导航'],['Selected work','精选作品'],['Project','项目'],['Role','职责'],['Context','背景'],['Focus','领域'],['Scroll','滚动浏览'],['View project ↗','查看项目 ↗'],['Back to work →','返回作品页 →'],['Manage','管理'],['About','关于'],['Concept','概念'],['Scope','范围'],['Deliverables','设计内容'],['Education','教育背景'],['Experience','实习经历'],['Capabilities','专业能力'],['Hobbies','个人兴趣'],['Current studies','在读'],['AND','与'],['SKILLS & TOOLS','技能与工具'],['MORE ABOUT ME','更多关于我'],['CLICK TO KNOW MORE','点击了解更多'],['ABOUT ME','关于我'],['CLICK AGAIN','再次点击'],['× CLOSE','× 关闭'],
 ['Visual Identity & Branding','视觉识别与品牌设计'],['Typography & Editorial Design','字体与编辑设计'],['Packaging & Character Design','包装与角色设计'],['UI & Interactive Experiences','界面与交互体验'],['Motion & AI Filmmaking','动态视觉与 AI 影像制作'],['3D Spatial Narratives','三维空间叙事'],['Finance & Trading','金融与交易'],['Coding & Programming','编程与开发'],['Photography & Editing','摄影与剪辑'],['Electronic Games','电子游戏'],['AI Video & Director','AI 影像与导演'],['Sports','体育运动'],['Filmmaking','影像创作'],['Art & Design','艺术与设计'],['Economics & Markets','经济与市场'],['Gaming','游戏'],['Travel','旅行'],['Creative Coding','创意编程'],['Basketball','篮球'],['Trading & Finance','交易与金融'],['CapCut','剪映'],
 ['University of the Arts London','伦敦艺术大学'],['The Hong Kong Polytechnic University','香港理工大学'],['BA (Hons) Graphic and Media Design','文学学士（荣誉）平面与媒体设计'],['MSc Innovative Multimedia Entertainment','理学硕士 创新多媒体娱乐'],['Charm Communications, Beijing, China','昌荣传播，中国北京'],['Charm Communications | Beijing','昌荣传播有限公司｜北京'],['AI Short Drama Director Intern','AI 短剧导演实习生'],['Jun — Aug 2026','2026 年 6—8 月'],['Storyboarding · AI production · Editing','分镜脚本 · AI 制作 · 后期剪辑'],['Guidance for new interns','指导新入职实习生'],['World Cup campaigns: Dongpeng / Mengniu','世界杯合作广告：东鹏特饮 / 蒙牛'],
 ['A MULTIDISCIPLINARY DESIGNER DRIVEN BY CURIOSITY AND A PASSION FOR EXPLORING THE WORLD. FASCINATED BY EMERGING TECHNOLOGIES, HUMAN BEHAVIOUR, AND THE FORCES SHAPING OUR SOCIETY, WITH A PARTICULAR INTEREST IN ECONOMICS AND FINANCIAL MARKETS.','一名由好奇心与探索热情驱动的跨学科设计师。关注新兴技术、人类行为及塑造社会的力量，尤其对经济与金融市场充满兴趣。'],
 ['BEYOND DESIGN, I’M AN AVID GAMER AND SPORTS ENTHUSIAST WHO ENJOYS EXPERIMENTING WITH IDEAS AND BRINGING THEM TO LIFE THROUGH INTERACTIVE EXPERIENCES AND GAMES OF MY OWN.','设计之外，我热爱游戏与体育运动，喜欢尝试新的想法，并通过交互体验和独立游戏将它们变为现实。'],
 ['An intelligent quantitative trading agent built by creating a multi-source data layer to collect and filter information, developing specialised sub-agent skills based on personal trading experience, setting decision thresholds, and using a central agent to integrate the insights and make final trading decisions.','一个智能量化交易代理：构建多源数据层以收集和筛选信息，结合个人交易经验开发专业子代理技能，设定决策阈值，再由中央代理整合分析并作出最终交易决策。'],
 ['VISUAL IDENTITY','视觉识别'],['TYPOGRAPHY','字体设计'],['MOTION','动态视觉'],['BRAND IDENTITY','品牌识别'],['ILLUSTRATION','插画'],['PACKAGING','包装设计'],['APP','应用设计'],['CAMPAIGN','传播设计'],['CHARACTER','角色设计'],['GAME DESIGN','游戏设计'],['UI','界面设计'],['BEHAVIOURAL EXPERIENCE','行为体验'],['E-COMMERCE','电子商务'],['IP DESIGN','IP 设计'],['3D SPACE','三维空间'],['INTERACTIVE NARRATIVE','交互叙事'],['Brand identity','品牌识别'],['Illustration','插画'],['Packaging','包装设计'],['App','应用设计'],['Visual identity','视觉识别'],['Characters','角色设计'],['Campaign','传播设计'],
 ['An exploration of letterforms through typography, print and motion.','通过字体、印刷与动态视觉探索字形的可能性。'],['A seasonal produce brand connecting packaging and digital experiences.','连接包装设计与数字体验的当季生鲜品牌。'],['Playful characters bringing plant-based food closer to everyday life.','用趣味角色，让植物性饮食走近日常生活。'],['Turning financial decisions and emotions into a playable experience.','将金融决策与情绪转化为可参与的游戏体验。'],['Connecting seafood shopping, information and character design.','连接海鲜购物、信息服务与角色设计。'],['An interactive spatial narrative exploring protection and control.','探索保护与控制的交互式空间叙事。'],
 ['From typographic experiments, a visual system spanning print and motion.','从文字实验出发，构建跨越平面与动态媒介的视觉系统。'],['Exploring AI hallucination and letterform reconstruction, the project combines rational grids with unstable visual changes to develop an experimental typographic identity.','以 AI 幻觉与字形重构为探索方向，将理性的网格结构与不稳定的视觉变化结合，发展字体实验及整体视觉语言。'],['The identity extends across posters, outdoor advertising, social media, web and motion, exploring how one visual system stays connected across different media.','设计延伸至海报、户外广告、社交媒体、网页和动态视觉，探索同一套视觉规则如何在不同媒介中保持联系。'],
 ['Inspired by seasonal produce, a brand experience spanning illustration, labels, packaging and digital applications.','以四季蔬果为灵感，构建从插画、标签到包装与数字应用的品牌体验。'],['A concept brand for seasonal plant-based fresh produce delivery in the UK. Its name takes the initials of the four seasons and echoes “What’s Fresh”.','英国当季植物性生鲜配送概念品牌。名称取自四季首字母，并呼应 “What’s Fresh”。'],['With branding and packaging at its core, the project presents a series of illustrations, seasonal colours, labels and mobile applications.','以品牌与包装为主线，展示系列插画、季节配色、标签系统及移动端应用。'],
 ['Taste your season.','品尝当季新鲜。'],['THE IDEA','品牌概念'],['ILLUSTRATION & COLOUR','插画与配色'],['LABEL SYSTEM','标签系统'],['DIGITAL EXTENSION','数字延伸'],['A fresh identity for every season.','每个季节，都有新鲜的表达。'],['From produce to a visual language.','从蔬果形态，到视觉语言。'],['One system. Different flavours.','统一系统，多样风味。'],['Designed to meet the shelf.','让设计走上货架。'],['The same freshness, on screen.','把新鲜延伸到屏幕。'],['Seasonal / Plant-based / Fresh produce','当季 / 植物性 / 生鲜蔬果'],
 ['WASS Fresh is a concept brand for seasonal plant-based fresh produce delivery in the UK. Its name comes from Winter, Autumn, Spring and Summer, and echoes “What’s Fresh”. Inspired by produce and seasonal change, the design connects illustration, labels, packaging and digital experiences.','WASS Fresh 是一个面向英国消费者的当季植物性生鲜配送概念品牌。名称来自 Winter、Autumn、Spring、Summer 的首字母，也呼应 “What’s Fresh”。设计以蔬果的形态与季节变化为线索，将插画、标签、包装与数字体验联系起来。'],['Geometric forms and clear silhouettes create a series of produce illustrations. Seasonal colours give each ingredient a distinct character within a unified identity.','以几何形态和清晰轮廓建立蔬果插画系列，结合季节配色，为不同食材建立统一而鲜明的视觉识别。'],['A consistent hierarchy of graphics, product names, information and barcodes gives every ingredient a clear label structure.','统一图形、品名、产品信息与条码的层级，让不同食材共享清晰的标签结构。'],['Illustrations, colours and product cards extend from physical packaging into mobile interfaces for a connected brand experience.','将实体包装中的插画、色彩和产品卡片延伸到移动端，形成连贯的品牌体验。'],
 ['A playful plant-based awareness campaign for the University of the Arts London canteen and café.','为伦敦艺术大学食堂与咖啡厅设计的趣味植物性饮食推广项目。'],['Using humour and approachable characters to make alternative food choices more visible.','通过幽默与亲切的角色形象，让更多饮食选择进入人们的视野。'],['Good food. Better choices.','好食物，更好的选择。'],['A PLAYFUL INTERVENTION','趣味干预'],['A small pause. A different choice.','稍作停留，换一种选择。'],['A plant-based awareness campaign for the University of the Arts London canteen and café. Through humour and character-led communication, INTERCEPTION interrupts habitual choices and makes the alternative easier to notice.','INTERCEPTION 是为伦敦艺术大学食堂与咖啡厅设计的植物性饮食推广项目。通过幽默与角色化传播，打断惯常的选择，让另一种可能更容易被看见。'],['Enter','进入'],['Notice','注意'],['Pause','停留'],['Reconsider','重新考虑'],['Try','尝试'],['MEET THE CREW','认识角色'],['Good food, with character.','让好食物拥有性格。'],['Five plant-based meals become a memorable cast. The chicken adds a humorous voice, inviting students to reconsider their usual choice without pressure.','五款植物性餐食组成鲜活的角色阵容。小鸡以幽默的口吻，轻松邀请学生重新考虑日常的饮食选择。'],['COLOUR PALETTE','配色方案'],['TYPE SAMPLE','字体示例'],['A FRIENDLIER MESSAGE','亲切的传播'],['Make the alternative visible.','让另一种选择被看见。'],['A clear visual presence in the canteen: bold food portraits, short messages and a friendly cast that brings plant-based choices into view.','以醒目的食物形象、简短的文案和亲切的角色，在食堂空间中建立清晰的视觉存在，让植物性餐食进入视野。'],['TAKE THE CAMPAIGN HOME','把传播带回家'],['One meal. One character.','一份餐食，一个角色。'],['The packaging and matching toys extend the campaign beyond the menu. Each character becomes a recognisable, collectable part of the same visual world.','包装与配套玩具将传播延伸到菜单之外。每个角色都成为同一视觉世界中可识别、可收藏的一部分。'],['KEEP THE CONVERSATION GOING','让对话延续'],['A little humour goes a long way.','一点幽默，让交流更长久。'],['The same character language extends across social posts, keeping the invitation light, friendly and easy to remember.','将统一的角色语言延伸到社交媒体，让邀请保持轻松、亲切，也更容易被记住。'],
 ['Turning financial choices and emotions into a playable experience.','将金融行为中的选择与情绪，转化为可参与的游戏体验。'],['Starting with greed, fear and decision-making, stock-market concepts are translated into the rules, visuals and interactive feedback of a multiplayer game.','以贪婪、恐惧与决策行为为切入点，将股票市场相关概念转译为多人游戏的规则、视觉与互动反馈。'],['From game flow to mobile interfaces, boards, characters, charts and events explore how players make choices in different situations.','从游戏流程到移动端界面，结合棋盘、角色、图表与事件反馈，探索玩家如何在不同情境下作出选择。'],['Connecting seafood shopping, information services and character experiences.','将海鲜购物、信息服务与角色体验连接在一起。'],['For a seafood e-commerce mini-program, user flows, information architecture and visual identity organise product discovery and shopping.','围绕海鲜电商小程序的使用场景，结合用户流程、信息架构与视觉识别设计，组织商品浏览和购物体验。'],['The SeaHi identity, blue visual system and character Nargeza connect the shopping interface with more approachable interactive content.','通过 SeaHi 品牌标识、蓝色视觉系统与角色 Nargeza，把电商界面与更具亲和力的互动内容联系起来。'],['As protection becomes control, how does space change the way we feel?','当保护逐渐成为控制，空间如何改变我们的感受？'],['Using the greenhouse as a metaphor, different spatial forms, scales and atmospheres explore the relationship between protection, dependence and control.','以温室状态为隐喻，通过不同空间的形态、尺度与氛围，探索保护、依赖和控制之间的关系。'],['Combining 3D scenes and interactive experiments, the narrative unfolds through movement and perception, inviting visitors to experience its themes.','结合 3D 场景与交互实验，将叙事融入空间行进与感知变化，让观众在参与中理解作品的主题。'],
 ['Project images coming soon.','项目图片即将更新。'],['Project not found.','未找到项目。'],['Page not found.','页面不存在。'],['Return home','返回首页'],['The page could not load. Please refresh.','页面暂时未能加载，请刷新。'],['Portfolio','作品集'],['Previous project','上一个项目'],['Next project','下一个项目'],['Choose a project','选择项目'],['Project covers','项目封面'],['Project image navigation','项目图片导航'],['Floating software tools','悬浮软件工具'],['Floating interests','悬浮兴趣图标'],['Close hobby details','关闭爱好详情'],
 ['Project management','项目管理'],['← Back to work','← 返回作品页'],['Please sign in with the website owner account to upload.','请使用网站所有者账号登录后上传。'],['Sign in with ChatGPT','登录 ChatGPT'],['YOUR PRIVATE STUDIO','你的私人工作室'],['Upload a new project','上传新项目'],['Once submitted, your project is saved to the website. The first image becomes the cover. JPG, PNG and WebP supported; up to 8 images, 8MB each.','提交后保存到网站，并加入顶部导航。第一张图片用作封面。支持 JPG、PNG、WebP，每张最多 8MB，最多 8 张。'],['Project name','项目名称'],['Design category','设计类别'],['One-line introduction','一句话介绍'],['Project description','项目说明'],['Project images','项目图片'],['Submit project ↗','提交项目 ↗'],['Uploaded projects','已上传项目'],['View ↗','查看 ↗'],['No projects added yet.','还没有新增项目。'],['For example: New Project','例如：New Project'],['Uploading and saving. Please wait…','正在上传并保存，请稍候…'],['Upload failed','上传失败'],['Up to 8 images, 8MB each, 32MB in total.','最多 8 张图片，每张不超过 8MB，总计不超过 32MB。']
 ];
 pairs.push(...[["A market of choices.","选择交织的市场。"],["THE IDEA","设计概念"],["What drives your next move?","是什么驱动你的下一步？"],["A multiplayer board game about financial speculation, media narratives and behavioural bias. Greed, fear and market events turn every decision into a negotiation between perceived control and uncertainty.","一款围绕金融投机、媒体叙事与行为偏差展开的多人桌游。贪婪、恐惧与市场事件，让每个决定都成为掌控感与不确定性之间的博弈。"],["CHOICE","选择"],["RISK","风险"],["CONSEQUENCE","后果"],["THE PLAYERS","玩家角色"],["Four minds. One market.","四种心态，同一个市场。"],["THE BOARD","游戏棋盘"],["Every square changes the game.","每一格，都改变局势。"],["Move across the board, trade shares and respond to events. The board connects individual choices with a market that no player fully controls.","沿棋盘前进、交易股票，并应对突发事件。个人选择与市场彼此影响，没有玩家能完全掌控局面。"],["ROLL","投掷"],["TRADE","交易"],["REACT","应对"],["THE EXPERIENCE","交互体验"],["Decisions become visible.","让决策变得可见。"],["Trading & assets","交易与资产"],["Market sentiment","市场情绪"],["Unexpected events","突发事件"],["Policy & response","政策与应对"],["GAME FLOW","游戏流程"],["A system of connected consequences.","环环相扣的决策系统。"],["The original game structure, reorganised into four connected paths.","将原有游戏结构重新梳理为四条相互关联的路径。"],["Character","角色"],["Game board","游戏棋盘"],["Asset system","资产系统"],["Stock market","股票市场"],["Game start","游戏开始"],["Start with the leveraged carousel","从杠杆转盘开始"],["Stock squares","股票格"],["Buy or sell · Receive dividends","买卖股票 · 获得分红"],["Policy or incident squares","政策或事件格"],["Draw an event card","抽取事件卡"],["Events reshape the market","事件改变市场"],["Fall into a hole to end the path","跌入洞中，结束本轮路径"],["Mandatory bank loan of $500","强制银行贷款 500 美元"],["Leveraged bank loan","杠杆银行贷款"],["Invest","投资"],["Wallet balance","钱包余额"],["Bank transfer","银行转账"],["Stock pledge","股票质押"],["Forced liquidation","强制平仓"],["Buy on the corresponding stock square","仅能在对应股票格买入"],["Large orders cause price volatility","大额订单引发价格波动"],["Fear and greed index","恐惧与贪婪指数"],["Sentiment swings trigger mass liquidation","情绪波动触发集体清算"],["Capital bailout & market dumping","资本救市与市场抛售"],["Return to the starting square","返回起点"],["A new round begins","新一轮开始"],["FROM SKETCH TO PLAY","从草稿到游戏"],["Making the system tangible.","让系统成为可感知的体验。"],["Original hand-drawn studies of the opening scene, board, trading interface, events, sentiment index and end state.","原始手绘研究：开场、棋盘、交易界面、事件、情绪指数和结束状态。"],["Opening scene","开场画面"],["Trading interface","交易界面"],["Events & policies","事件与政策"],["Board perspective","棋盘视角"],["Sentiment index","情绪指数"],["End state","结束状态"],["Character studies","角色研究"],["IN PLAY","游戏呈现"],["Play the market.","参与这场市场博弈。"]]);
 const clean=s=>s.replace(/\s+/g,' ').trim(),toZh=new Map(),toEn=new Map();
 pairs.forEach(([en,zh])=>{toZh.set(clean(en).toLowerCase(),zh);toEn.set(clean(zh),en)});
 let lang='en';try{const saved=localStorage.getItem('portfolio-language');if(saved==='zh'||saved==='en')lang=saved}catch{}
 const originals=new WeakMap();let button,observer,frame=0;
 function translate(text){
  const key=clean(text),dict=lang==='zh'?toZh:toEn,lookup=k=>dict.get(lang==='zh'?k.toLowerCase():k);
  if(key.startsWith('©'))return text.replace('Beijing / London / Hong Kong',lang==='zh'?'北京 / 伦敦 / 香港':'Beijing / London / Hong Kong');
  let value=lookup(key);if(value)return text.replace(key,value);
  const prefix=key.match(/^([→←↑↓]\s*|\d{2}\s*\/\s*)(.+)$/);if(prefix){value=lookup(prefix[2]);if(value)return prefix[1]+value}
  if(key.includes(' / '))return key.split(' / ').map(p=>lookup(p)||p).join(' / ');
  if(key.includes('→')&&key!=='→')return key.split('→').map(p=>lookup(clean(p))||p).join(' → ');
  const view=key.match(/^(查看|打开) (.+)$/);if(view&&lang==='en')return(view[1]==='查看'?'View ':'Open ')+view[2];
  const jump=key.match(/^跳转到第 (\d+) 张：(.*)$/);if(jump)return(lang==='en'?'Jump to image '+jump[1]+': ':'跳转到第 '+jump[1]+' 张：')+translate(jump[2]);
  const orbit=key.match(/^(.*?)( 移到手掌上方| 查看详情)$/);if(orbit)return translate(orbit[1])+(lang==='en'?(orbit[2].includes('详情')?' — View details':' — Move above the hand'):orbit[2]);
  if(lang==='en'&&key==='点击人偶查看 Skills and Tools')return'Click the character to view Skills and Tools';
  if(lang==='en'&&key==='点击人偶查看 More About Me')return'Click the character to view More About Me';
  if(lang==='en'&&key==='点击人偶返回个人介绍')return'Click the character to return to About';
  return text;
 }
 function apply(){
  frame=0;observer?.disconnect();
  document.documentElement.lang=lang==='zh'?'zh-CN':'en';
  const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement?.closest('script,style,textarea,[data-no-translate]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  let node;while(node=walk.nextNode()){
   let entry=originals.get(node);if(!entry||node.nodeValue!==entry.last)entry={source:node.nodeValue};
   const value=translate(entry.source);if(node.nodeValue!==value)node.nodeValue=value;
   entry.last=value;originals.set(node,entry);
  }
  document.querySelectorAll('[aria-label],[title],[alt],[placeholder]').forEach(el=>{
   if(el.closest('[data-no-translate]'))return;
   let entry=originals.get(el)||{};
   for(const attr of ['aria-label','title','alt','placeholder']){
    if(!el.hasAttribute(attr))continue;let item=entry[attr],current=el.getAttribute(attr);
    if(!item||current!==item.last)item={source:current};const value=translate(item.source);
    if(current!==value)el.setAttribute(attr,value);item.last=value;entry[attr]=item;
   }originals.set(el,entry);
  });
  if(button){button.innerHTML=`<span lang="zh" class="${lang==='zh'?'active':''}">中</span><span aria-hidden="true">/</span><span lang="en" class="${lang==='en'?'active':''}">EN</span>`;button.setAttribute('aria-label',lang==='zh'?'Switch to English':'切换为中文');button.title=lang==='zh'?'Switch to English':'切换为中文'}
  document.title=document.title.replace(/Portfolio|作品集/g,lang==='zh'?'作品集':'Portfolio');
  observer?.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['alt','aria-label','placeholder','title']});
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(apply)}
 function setLanguage(next){lang=next;try{localStorage.setItem('portfolio-language',lang)}catch{}apply();window.dispatchEvent(new CustomEvent('portfolio-languagechange',{detail:{language:lang}}))}
 function init(){
  button=document.createElement('button');button.type='button';button.className='language-toggle';button.dataset.noTranslate='';button.addEventListener('click',()=>setLanguage(lang==='zh'?'en':'zh'));document.body.append(button);
  const style=document.createElement('style');style.textContent='.language-toggle{position:fixed;z-index:10001;left:32%;right:auto;top:1.5%;display:flex;align-items:center;gap:8px;background:#edededf2;border:1px solid #15151540;border-radius:0;color:#151515;padding:7px 10px;font:12px/1.2 Arial,"Microsoft YaHei",sans-serif;cursor:pointer;pointer-events:auto}.language-toggle span{opacity:.4}.language-toggle .active{opacity:1;font-weight:700}.language-toggle:focus-visible{outline:2px solid #002fa7;outline-offset:3px}html[lang="zh-CN"] .about-statement,html[lang="zh-CN"] .about-personal{font-family:"Microsoft YaHei","PingFang SC",sans-serif;letter-spacing:0}html[lang="zh-CN"] .site-nav :is(a,button){letter-spacing:0;line-height:1.1}@media(max-width:700px){.language-toggle{left:32%;right:auto;top:48px;padding:6px 8px;font-size:11px}}';document.head.append(style);
  observer=new MutationObserver(schedule);apply();window.addEventListener('storage',e=>{if(e.key==='portfolio-language'&&(e.newValue==='zh'||e.newValue==='en')){lang=e.newValue;apply()}});
 }
 window.portfolioLanguage={get language(){return lang},set:setLanguage,apply};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
