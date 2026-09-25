import { computed, readonly, ref } from 'vue';

const STORAGE_KEY = 'relay-cn-locale';
const fallbackLocale = 'zh';
const locale = ref(loadLocale());
syncDocumentLocale(locale.value);

const messages = {
  zh: {
    common: {
      skipToContent: '跳转到主要内容',
      metaDescription: '围绕 Rusted Warfare 联机、服务器和社区资源，提供长期维护的服务入口与基础设施支持。',
      labelSeparator: '，',
      newWindowLabel: '新窗口打开',
      routeLoading: '页面加载中',
      routeLoadError: '页面加载失败，请刷新后重试。',
      reloadPage: '刷新重试',
    },
    nav: {
      home: '首页',
      about: '关于我们',
      links: '合作资源',
      maps: '地图站',
      projects: '公开项目',
      resources: '资源',
      tos: '用户服务条款',
      sponsorship: '资助计划',
      docs: '查看文档',
      console: '进入控制台',
      expand: '展开导航',
      collapse: '收起导航',
      brandSubtitle: 'Rusted Warfare Service',
      language: '语言',
    },
    footer: {
      desc: '围绕 Rusted Warfare 联机、服务器和社区资源，提供长期维护的服务入口与基础设施支持。',
      products: '运营产品',
      relayCn: 'RELAY-CN',
      maps: '地图站',
      team: '团队',
      github: 'GitHub',
      docs: '查看文档',
      tos: '服务条款',
      sponsorship: '资助计划',
      contact: '联系我们',
      qq: '腾讯 QQ：1346535085',
      version: '版本 2026.05',
      servicePortal: '服务入口',
      copyright: '© 2026 NebulaPause.Group / RELAY-CN.Team All rights reserved.',
    },
    home: {
      heroKicker: 'GLOBAL CONNECTIVITY',
      heroBadge: '',
      heroIssue: 'QuickLink World',
      heroVolume: '2026 · VOL.01',
      heroRegions: '成都 · 北京 · 镇江 · 绍兴 · 广州 · Hong Kong',
      heroNetwork: 'RELAY-CN · RUSTED WARFARE',
      heroLine: '面向 Rusted Warfare 社区的联机服务与资源门户',
      heroLead: 'RELAY-CN Group 由 NebulaPause / RELAY-CN 维护，提供 RELAY 接入、服务器服务、公开项目、地图资源与文档入口。我们以稳定运行、清晰接入和长期维护为基本目标。',
      consoleCta: '进入控制台',
      consoleCtaDesc: '打开 RELAY-CN 控制台',
      docsCta: '查看接入文档',
      docsCtaDesc: '阅读 RELAY 接入说明与准备',
      foundationSummary: 'RELAY-CN 基础信息',
      founded: '成立',
      team: '团队',
      performance: 'Performance',
      performanceSummary: '运营能力摘要',
      performanceTitle: '运营规模与服务投入',
      performanceDesc: '以下数据来自长期运营积累，用于说明服务规模、使用频次和持续维护投入。',
      servedPlayers: '累计服务玩家人次',
      servedPlayersMajor: '2',
      servedPlayersUnit: '亿人次',
      servedPlayersValue: '2亿人次+',
      servedPlayersNote: '覆盖玩家访问、连接与联机场景',
      uplist: '累计 UpList 次数',
      uplistMajor: '1200',
      uplistUnit: '万人次',
      uplistNote: '来自社区列表与房间发现请求',
      rooms: '累计房间次数',
      roomsMajor: '3000',
      roomsUnit: '万人次',
      roomsNote: '覆盖联机大厅与房间会话记录',
      partnersEyebrow: 'Partners',
      partnersTitle: '合作伙伴 · 上游 · 设施供应商',
      partnersLabel: '合作伙伴',
      partnersDesc: 'RELAY-CN 与上游网络、云服务及基础设施伙伴协同建设服务能力，覆盖不同地区和网络环境下的接入需求。',
      serviceEyebrow: 'Service',
      serviceTitle: '联机接入、服务器与社区资源集中呈现',
      serviceDesc: '',
      capabilityServer: '游戏服务器服务',
      capabilityServerText: '面向铁锈战争玩家与社区服，提供可直接接入的 RELAY 服务，降低接入配置与问题定位成本。',
      capabilityLatency: '低延迟互联',
      capabilityLatencyText: '通过多节点部署与合作网络优化跨区域连接，提升不同网络环境下的接入稳定性。',
      capabilityProjects: '公开项目生态',
      capabilityProjectsText: '集中展示公开项目与协作入口，方便玩家、服主和开发者了解服务范围。',
      capabilityMaps: '地图与资源入口',
      capabilityMapsText: '整合地图站、文档与公开项目，帮助玩家和社区团队快速完成接入准备。',
      docs: '文档',
      docsDesc: '了解 RELAY 服务说明、接入方式与使用前准备。',
      projects: '公开项目',
      projectsDesc: '查看 RELAY-CN GitHub，追踪公开项目与协作入口。',
      maps: '地图站',
      mapsDesc: '进入 Rusted Warfare 地图资源站，浏览玩家生态内容。',
      serviceEntry: 'Resources',
      serviceEntryTitle: '服务文档、地图资源与公开项目',
      serviceEntryDesc: '将服务说明、地图资源站和公开项目集中呈现，方便玩家和社区团队快速确认可用资源。',
      network: 'Network Coverage',
      networkTitle: '多节点部署支撑跨区域接入',
      networkDesc: 'RELAY-CN 通过节点部署、网络资源与基础设施协作提升连接质量，支持不同网络环境下的稳定接入。',
      worldMap: '节点覆盖示意图',
      nodeChengdu: '成都',
      nodeBeijing: '北京',
      nodeZhenjiang: '镇江',
      nodeShaoxing: '绍兴',
      nodeGuangzhou: '广州',
      nodeHongKong: 'Hong Kong',
    },
    about: {
      metaDescription: '了解 RELAY-CN 的维护团队、节点部署、服务范围与面向 Rusted Warfare 社区的长期运营目标。',
      eyebrow: 'About RELAY-CN',
      title: '面向 Rusted Warfare 社区的服务门户。',
      desc: 'RELAY-CN 聚焦 Rusted Warfare / 铁锈战争的服务器服务、RELAY 接入、公开项目与玩家资源，为玩家、服主与社区团队提供统一入口。',
      panelLabel: '服务摘要',
      panelValue: 'Rusted Warfare Relay',
      panelText: 'RELAY 接入、服务器服务、地图资源与公开项目。',
      metricsSummary: 'RELAY-CN 数据摘要',
      nodes: '节点',
      mission: 'Mission',
      missionTitle: '持续维护稳定、清晰、可追溯的联机服务基础。',
      missionDesc: '我们通过节点部署、合作网络、公开文档与资源整理，持续改善铁锈战争联机场景中的接入体验。',
      principlePlayer: '玩家优先',
      principlePlayerText: '降低联机接入门槛，让玩家不必理解复杂网络细节，也能完成基本接入。',
      principlePath: '路径清晰',
      principlePathText: '围绕服主与社区团队的实际使用流程组织文档、地图站与公开项目，减少查找和沟通成本。',
      principleOpen: '保持开放',
      principleOpenText: '保持公开项目、地图站与文档可访问，方便玩家、开发者和社区协作者了解服务范围。',
    },
    links: {
      metaDescription: '集中访问 RELAY-CN 公开项目、地图资源站、接入文档与社区合作资源。',
      resources: 'Resources',
      title: '合作资源与常用入口',
      desc: '集中整理 RELAY-CN 公开项目、地图站、文档和社区合作站点，方便快速访问。',
      directory: 'Link Directory',
      directoryTitle: '社区资源目录',
      directoryDesc: '项目、地图资源、文档与社区合作站点集中在这里，方便玩家和开发者访问常用服务。',
      fancyName: 'Fancy-CN',
      fancyDesc: 'RELAY-幻想天域（CN）',
      rankName: 'Rank-CN',
      rankDesc: '小明排位（CN）',
      simpCloudName: 'SimpCloud',
      simpCloudDesc: '简幻云',
      githubName: 'RELAY-CN GitHub',
      githubDesc: '公开项目入口',
      mapsName: 'Rusted Warfare Maps',
      mapsDesc: '铁锈战争地图资源',
      docsName: 'RELAY 接入文档',
      docsDesc: '接入说明与准备',
    },
    tos: {
      metaDescription: '阅读 RELAY-CN 服务条款，了解用户责任、使用限制、隐私说明、服务终止与争议处理规则。',
      eyebrow: 'Terms of Service',
      title: '用户服务条款',
      desc: '欢迎使用 RELAY-CN 服务。以下条款用于界定服务边界、用户责任、使用限制与争议处理方式；使用前请仔细阅读。',
      panelLabel: '条款摘要',
      panelValue: 'RELAY-CN 服务',
      panelText: '适用于服务器服务、RELAY 接入及相关资源入口。',
      responsibility: 'Responsibility',
      responsibilityTitle: '使用服务前，请先确认责任边界。',
      responsibilityDesc: '本页说明用户责任、使用限制、隐私说明、服务终止、免责声明与争议解决等事项。',
      userResponsibility: '用户责任',
      accountSecurity: '注册与账户安全',
      accountSecurityText1: '使用免费服务通常不需要注册账户，但用户仍需对其当前 IP 下发起的操作承担责任。',
      accountSecurityText2: '使用付费服务时，用户需要注册账户，并确保提交的信息真实、准确、完整。用户应妥善保管账户信息，并对该账户下产生的所有活动负责。',
      compliance: '遵守法律法规',
      complianceText: '用户在使用本服务时，必须遵守所有适用的法律法规及平台规则。',
      restrictions: '使用限制',
      prohibited: '禁止行为',
      prohibitedText1: '用户不得使用本服务从事违法、欺诈、侵权或破坏服务稳定性的行为。',
      prohibitedText2: '禁止发布或传播淫秽、暴力、种族歧视、诽谤等不当内容。',
      prohibitedText3: '禁止滥用服务，包括但不限于发送垃圾信息、恶意骚扰其他用户，以及利用游戏或系统漏洞破坏正常秩序。',
      accountManagement: '账户管理',
      accountManagementText: '用户不得出售、转让或出租账户。每位用户仅允许注册一个账户；如发现多账户滥用行为，团队可采取相应限制措施。',
      privacy: '隐私说明',
      privacyText: '我们重视用户隐私，并仅在服务运行所需范围内处理相关信息。更完整的隐私说明将在独立页面中提供。',
      termination: '服务终止',
      userTermination: '用户终止',
      userTerminationText: '用户可以随时停止使用本服务。如需处理账户相关事项，可联系 RELAY-CN 团队。',
      teamTermination: '团队终止',
      teamTerminationText: '如果用户违反本服务条款，团队有权在不事先通知的情况下限制、暂停或终止其服务使用权。',
      disclaimer: '免责声明',
      disclaimerText: '本服务按“现状”提供。团队不对服务的持续性、准确性或及时性作出绝对保证；因用户使用或无法使用本服务而导致的间接、偶然、特殊或后果性损害，团队不承担责任。',
      disputes: '争议解决',
      disputesText: '本服务条款受中华人民共和国大陆法律管辖。',
    },
    notFound: {
      metaDescription: '当前地址不存在或已移动，可返回 RELAY-CN 首页继续浏览联机服务、服务器与社区资源。',
      eyebrow: 'Page Not Found',
      title: '没有找到这个页面',
      desc: '你访问的地址不存在或已移动。可以返回首页，重新浏览 RELAY-CN 的服务入口与资源内容。',
      home: '返回首页',
    },
    sponsorship: {
      metaDescription: '了解 RELAY-CN 社区资助计划，我们承担项目赤字并提供长期服务器支持，同时尊重项目自主运营。',
      eyebrow: 'Community Sponsorship',
      title: '社区资助计划',
      desc: 'RELAY-CN 上线多年有余。RELAY-CN 已初步实现稳定运营，虽未还清此前的服务器费用赤字，但我们本着服务玩家，促进游戏社区发展的理念，持续投入资源支持社区项目。',
      panelLabel: '资助摘要',
      panelValue: 'RELAY-CN 社区',
      panelText: '承担项目赤字，提供长期服务器与 CDN 支持，尊重项目自主运营。',
      commitment: 'Commitment',
      commitmentTitle: '我们的承诺',
      commitmentDesc: '我们会承担目标项目此前所有的费用赤字，并在可预见的未来为目标项目持续提供服务器、CDN 等大额费用*。',
      principles: 'Principles',
      principlesTitle: '资助原则',
      principlesDesc: '在资助的过程中，我们同样会依照开放自愿的原则，尊重原项目的自主运营权，不干预任何项目和社区的发展方向。',
      coverageTitle: '费用覆盖',
      coverageText1: '我们将承担目标项目此前所有的服务器费用赤字，确保项目不因历史负债而影响正常运营。',
      coverageText2: '在可预见的未来，我们将持续提供服务器、CDN、带宽等基础设施的大额费用支持，让项目维护者可以专注于内容和社区建设。',
      autonomyTitle: '尊重自主权',
      autonomyText1: '我们严格遵循开放自愿的原则，尊重每个项目的自主运营权和决策权。',
      autonomyText2: '我们不会干预任何项目的发展方向、运营策略、社区管理或内容决策，项目团队保持完全的独立性和自主性。',
      transparencyTitle: '透明公开',
      transparencyText: '资助相关的费用支出和项目进展将保持透明，确保社区成员了解资源的使用情况。',
      disclaimerTitle: '* 免责声明',
      disclaimerText: '上述承诺基于 RELAY-CN 当前的运营状况和资源能力。如遇不可抗力或运营环境发生重大变化，我们将提前与受资助项目沟通并寻找替代方案。',
    },
  },
  en: {
    common: {
      skipToContent: 'Skip to main content',
      metaDescription: 'A maintained service and infrastructure portal for Rusted Warfare multiplayer, servers, community resources, and public projects.',
      labelSeparator: ', ',
      newWindowLabel: 'opens in a new window',
      routeLoading: 'Loading page',
      routeLoadError: 'The page could not be loaded. Refresh to try again.',
      reloadPage: 'Refresh and retry',
    },
    nav: {
      home: 'Home',
      about: 'About',
      links: 'Partners',
      maps: 'Maps',
      projects: 'Projects',
      resources: 'Resources',
      tos: 'Terms of Service',
      sponsorship: 'Sponsorship',
      docs: 'Documentation',
      console: 'Open Console',
      expand: 'Open navigation',
      collapse: 'Close navigation',
      brandSubtitle: 'Rusted Warfare Service',
      language: 'Language',
    },
    footer: {
      desc: 'A maintained service and infrastructure portal for Rusted Warfare multiplayer, servers, community resources, and public projects.',
      products: 'Products',
      relayCn: 'RELAY-CN',
      maps: 'Maps',
      team: 'Team',
      github: 'GitHub',
      docs: 'Documentation',
      tos: 'Terms of Service',
      sponsorship: 'Sponsorship',
      contact: 'Contact',
      qq: 'Tencent QQ: 1346535085',
      version: 'VER. 2026.05',
      servicePortal: 'Service Portal',
      copyright: '© 2026 NebulaPause.Group / RELAY-CN.Team All rights reserved.',
    },
    home: {
      heroKicker: 'GLOBAL CONNECTIVITY',
      heroBadge: '',
      heroIssue: 'QuickLink World',
      heroVolume: '2026 · VOL.01',
      heroRegions: 'Chengdu · Beijing · Zhenjiang · Shaoxing · Guangzhou · Hong Kong',
      heroNetwork: 'RELAY-CN · RUSTED WARFARE',
      heroLine: 'A service and resource portal for the Rusted Warfare community.',
      heroLead: 'RELAY-CN Group is maintained by NebulaPause / RELAY-CN, providing RELAY access, server services, public projects, map resources, and documentation for Rusted Warfare. We focus on stable operation, clear access, and long-term maintenance.',
      consoleCta: 'Open Console',
      consoleCtaDesc: 'Open the RELAY-CN console',
      docsCta: 'Read Access Docs',
      docsCtaDesc: 'Read RELAY access instructions and preparation',
      foundationSummary: 'RELAY-CN basic information',
      founded: 'Founded',
      team: 'Team',
      performance: 'Performance',
      performanceSummary: 'Operational capability summary',
      performanceTitle: 'Operational Scale And Service Investment',
      performanceDesc: 'Long-running service data shows usage scale, request volume, and continued maintenance effort.',
      servedPlayers: 'Total player sessions served',
      servedPlayersMajor: '200',
      servedPlayersUnit: 'M sessions',
      servedPlayersValue: '200M+',
      servedPlayersNote: 'Across player access, routing, and multiplayer use',
      uplist: 'Total UpList submissions',
      uplistMajor: '12',
      uplistUnit: 'M UpList submissions',
      uplistNote: 'From community listing and room discovery requests',
      rooms: 'Total room sessions',
      roomsMajor: '30',
      roomsUnit: 'M room sessions',
      roomsNote: 'Across lobbies and room session records',
      partnersEyebrow: 'Partners',
      partnersTitle: 'Partners · Upstreams · Infrastructure Providers',
      partnersLabel: 'Partners',
      partnersDesc: 'RELAY-CN works with upstream networks, cloud platforms, and infrastructure partners to support access needs across regions and network environments.',
      serviceEyebrow: 'Service',
      serviceTitle: 'Multiplayer access, servers, and community resources in one portal.',
      serviceDesc: '',
      capabilityServer: 'Game Server Services',
      capabilityServerText: 'Direct RELAY services for Rusted Warfare players and community servers, reducing setup and issue-triage costs.',
      capabilityLatency: 'Low-Latency Interconnect',
      capabilityLatencyText: 'Multi-node deployment and partner networks improve access stability across regions and network environments.',
      capabilityProjects: 'Open Project Ecosystem',
      capabilityProjectsText: 'Public projects and collaboration entries help players, hosts, and developers understand service scope.',
      capabilityMaps: 'Maps And Resource Entry',
      capabilityMapsText: 'Maps, documentation, and public projects are organized together so players and communities can prepare access faster.',
      docs: 'Documentation',
      docsDesc: 'Read RELAY service notes, access methods, and preparation steps.',
      projects: 'Public Projects',
      projectsDesc: 'View RELAY-CN on GitHub for public projects and collaboration entry points.',
      maps: 'Maps',
      mapsDesc: 'Open the Rusted Warfare map resource site and browse player-created content.',
      serviceEntry: 'Resources',
      serviceEntryTitle: 'Service docs, map resources, and public projects.',
      serviceEntryDesc: 'Service notes, map resources, and public projects are presented together so players and communities can quickly confirm available resources.',
      network: 'Network Coverage',
      networkTitle: 'Multi-node deployment supports cross-region access.',
      networkDesc: 'RELAY-CN improves connection quality through node deployment, network resources, and infrastructure collaboration to support stable access across network environments.',
      worldMap: 'Node coverage map',
      nodeChengdu: 'Chengdu',
      nodeBeijing: 'Beijing',
      nodeZhenjiang: 'Zhenjiang',
      nodeShaoxing: 'Shaoxing',
      nodeGuangzhou: 'Guangzhou',
      nodeHongKong: 'Hong Kong',
    },
    about: {
      metaDescription: 'Learn about RELAY-CN maintainers, node coverage, service scope, and long-term operations for the Rusted Warfare community.',
      eyebrow: 'About RELAY-CN',
      title: 'A service portal for the Rusted Warfare community.',
      desc: 'RELAY-CN focuses on Rusted Warfare server services, RELAY access, public projects, and player resources, providing a unified entry point for players, hosts, and communities.',
      panelLabel: 'Service Summary',
      panelValue: 'Rusted Warfare Relay',
      panelText: 'RELAY access, server services, map resources, and public projects.',
      metricsSummary: 'RELAY-CN data summary',
      nodes: 'Nodes',
      mission: 'Mission',
      missionTitle: 'Maintain a stable, clear, and traceable multiplayer service foundation.',
      missionDesc: 'Through node deployment, partner networks, public documentation, and resource organization, we continue to improve Rusted Warfare multiplayer access.',
      principlePlayer: 'Player First',
      principlePlayerText: 'Lower the multiplayer access barrier so players can complete basic access without understanding complex network details.',
      principlePath: 'Clear Path',
      principlePathText: 'Organize documentation, maps, and public projects around practical workflows used by hosts and community teams.',
      principleOpen: 'Keep Open',
      principleOpenText: 'Keep public projects, maps, and documentation accessible so players, developers, and community collaborators can understand service scope.',
    },
    links: {
      metaDescription: 'Access RELAY-CN public projects, map resources, documentation, and community partner links from one directory.',
      resources: 'Resources',
      title: 'Partner resources and common entries.',
      desc: 'RELAY-CN public projects, map resources, documentation, and community partner sites in one place.',
      directory: 'Link Directory',
      directoryTitle: 'Community resource directory.',
      directoryDesc: 'Projects, map resources, documentation, and community partner sites are grouped here for quick access by players and developers.',
      fancyName: 'Fancy-CN',
      fancyDesc: 'RELAY-Fantasy Realm (CN)',
      rankName: 'Rank-CN',
      rankDesc: 'Xiaoming Ranking (CN)',
      simpCloudName: 'SimpCloud',
      simpCloudDesc: 'SimpCloud hosting',
      githubName: 'RELAY-CN GitHub',
      githubDesc: 'Public project entry',
      mapsName: 'Rusted Warfare Maps',
      mapsDesc: 'Rusted Warfare map resources',
      docsName: 'RELAY Access Docs',
      docsDesc: 'Access notes and preparation',
    },
    tos: {
      metaDescription: 'Read RELAY-CN terms covering user responsibilities, usage restrictions, privacy notes, service termination, and dispute handling.',
      eyebrow: 'Terms of Service',
      title: 'Terms of Service',
      desc: 'Welcome to RELAY-CN. These terms define service boundaries, user responsibilities, usage limits, and dispute handling. Please read them before use.',
      panelLabel: 'Policy Summary',
      panelValue: 'RELAY-CN Service',
      panelText: 'Applies to server services, RELAY access, and related resource entry points.',
      responsibility: 'Responsibility',
      responsibilityTitle: 'Confirm responsibility boundaries before using the service.',
      responsibilityDesc: 'This page explains user responsibilities, restrictions, privacy notes, termination, disclaimers, and dispute resolution.',
      userResponsibility: 'User Responsibilities',
      accountSecurity: 'Registration And Account Security',
      accountSecurityText1: 'Free services usually do not require an account, but users remain responsible for actions initiated from their current IP address.',
      accountSecurityText2: 'Paid services require account registration with truthful, accurate, and complete information. Users must protect account credentials and are responsible for all account activity.',
      compliance: 'Legal Compliance',
      complianceText: 'Users must comply with all applicable laws, regulations, and platform rules while using the service.',
      restrictions: 'Usage Restrictions',
      prohibited: 'Prohibited Conduct',
      prohibitedText1: 'Users may not use the service for illegal, fraudulent, infringing, or service-disrupting activity.',
      prohibitedText2: 'Obscene, violent, discriminatory, defamatory, or otherwise inappropriate content is prohibited.',
      prohibitedText3: 'Service abuse is prohibited, including spam, harassment, and exploiting games or systems to disrupt normal order.',
      accountManagement: 'Account Management',
      accountManagementText: 'Users may not sell, transfer, or rent accounts. Each user may register one account; abuse through multiple accounts may result in restrictions.',
      privacy: 'Privacy Notice',
      privacyText: 'We value user privacy and process related information only within the scope needed for service operation. A fuller privacy notice may be provided separately.',
      termination: 'Service Termination',
      userTermination: 'User Termination',
      userTerminationText: 'Users may stop using the service at any time. Contact the RELAY-CN team for account-related matters.',
      teamTermination: 'Team Termination',
      teamTerminationText: 'If users violate these terms, the team may restrict, suspend, or terminate service access without prior notice.',
      disclaimer: 'Disclaimer',
      disclaimerText: 'The service is provided as is. The team does not make absolute guarantees about continuity, accuracy, or timeliness, and is not liable for indirect, incidental, special, or consequential damages caused by use or inability to use the service.',
      disputes: 'Dispute Resolution',
      disputesText: 'These terms are governed by the laws of mainland China.',
    },
    notFound: {
      metaDescription: 'This address does not exist or has moved. Return to RELAY-CN to continue browsing services and community resources.',
      eyebrow: 'Page Not Found',
      title: 'This page cannot be found.',
      desc: 'The address may be incorrect or the page may have moved. Return home to continue browsing RELAY-CN services and resources.',
      home: 'Back home',
    },
    sponsorship: {
      metaDescription: 'Learn about RELAY-CN community sponsorship: we cover project deficits and provide long-term server support while respecting project autonomy.',
      eyebrow: 'Community Sponsorship',
      title: 'Community Sponsorship Program',
      desc: 'RELAY-CN has been operational for years. While we have not yet cleared our own server cost deficit, we remain committed to serving players and fostering community growth by supporting projects with resources.',
      panelLabel: 'Sponsorship Summary',
      panelValue: 'RELAY-CN Community',
      panelText: 'Cover project deficits, provide long-term server and CDN support, respect project autonomy.',
      commitment: 'Commitment',
      commitmentTitle: 'Our Commitment',
      commitmentDesc: 'We will cover all existing deficits of sponsored projects and commit to continuously supporting their major expenses (servers, CDN, etc.) in the foreseeable future.',
      principles: 'Principles',
      principlesTitle: 'Sponsorship Principles',
      principlesDesc: 'Throughout the sponsorship process, we adhere to principles of openness and voluntariness, respecting each project\'s autonomy and never interfering with any project\'s development direction or community management.',
      coverageTitle: 'Cost Coverage',
      coverageText1: 'We will cover all existing server cost deficits of sponsored projects, ensuring that historical debt does not affect normal operations.',
      coverageText2: 'In the foreseeable future, we will continue to provide major infrastructure support including servers, CDN, and bandwidth, allowing project maintainers to focus on content and community building.',
      autonomyTitle: 'Respecting Autonomy',
      autonomyText1: 'We strictly follow principles of openness and voluntariness, respecting each project\'s operational autonomy and decision-making authority.',
      autonomyText2: 'We will not interfere with any project\'s development direction, operational strategy, community management, or content decisions. Project teams retain complete independence and autonomy.',
      transparencyTitle: 'Transparency',
      transparencyText: 'Sponsorship-related expenses and project progress will remain transparent, ensuring community members understand resource allocation.',
      disclaimerTitle: '* Disclaimer',
      disclaimerText: 'The above commitments are based on RELAY-CN\'s current operational status and resource capacity. In the event of force majeure or significant changes in the operating environment, we will communicate with sponsored projects in advance and seek alternative solutions.',
    },
  },
};

function loadLocale() {
  const storage = getLocaleStorage();
  if (!storage) {
    return fallbackLocale;
  }

  try {
    const stored = storage.getItem(STORAGE_KEY);
    return stored === 'en' || stored === 'zh' ? stored : fallbackLocale;
  } catch {
    return fallbackLocale;
  }
}

function getLocaleStorage() {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    // 浏览器隐私策略可能让 localStorage getter 抛异常，语言默认值不能阻断页面初始化。
    return window.localStorage;
  } catch {
    return null;
  }
}

function persistLocale(nextLocale) {
  const storage = getLocaleStorage();
  if (!storage) {
    return;
  }

  try {
    storage.setItem(STORAGE_KEY, nextLocale);
  } catch {
    // 存储失败时保留本次内存态语言，避免交互被浏览器策略打断。
  }
}

function syncDocumentLocale(nextLocale) {
  if (typeof document === 'undefined') {
    return;
  }

  // 同步文档语言，确保浏览器翻译与辅助技术使用当前界面语言。
  document.documentElement.lang = nextLocale;
}

function resolveMessage(path) {
  return path.split('.').reduce((value, key) => value?.[key], messages[locale.value])
    ?? path.split('.').reduce((value, key) => value?.[key], messages[fallbackLocale])
    ?? path;
}

export function useI18n() {
  const t = (path) => resolveMessage(path);
  const currentLocale = readonly(locale);
  const isEnglish = computed(() => locale.value === 'en');

  const setLocale = (nextLocale) => {
    if (!messages[nextLocale]) {
      return;
    }
    locale.value = nextLocale;
    syncDocumentLocale(nextLocale);
    persistLocale(nextLocale);
  };

  const toggleLocale = () => {
    setLocale(locale.value === 'zh' ? 'en' : 'zh');
  };

  return {
    locale: currentLocale,
    isEnglish,
    setLocale,
    toggleLocale,
    t,
  };
}
