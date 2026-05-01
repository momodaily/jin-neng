import { useEffect, useMemo, useState, type ReactNode } from "react";

type LoginMode = "password" | "code";
type FeedbackType = "error" | "success" | "";
type PolicyType = "user" | "privacy" | null;
type Screen = "login" | "profile" | "pending" | "home" | "learning" | "personalCenter" | "settings" | "privacyPolicy" | "aboutUs" | "personalInfo" | "editNickname" | "editPhone" | "myViolationInfo" | "myFavorites" | "mySafetyDuty" | "myCertificates" | "addCertificate" | "updateCertificate" | "myStudy" | "messageCenter" | "messageDetail" | "pointsCenter" | "pointsMall" | "myPoints" | "pointsRules" | "redemptionRecord" | "practice" | "practiceQuestion" | "examMode" | "examQuestion" | "examScore" | "examAnalysis" | "dutyList" | "dutyDetail" | "bookshelf" | "bookDetail" | "detail";
type Gender = "男" | "女" | "";
type MockUserStatus = "firstLogin" | "pendingReview" | "approved";
type ResourceType = "articleText" | "articleImage" | "videoOnly" | "videoText" | "file";
type MainTabKey = "learning" | "home" | "profile";
type MyStudyTabKey = "exam" | "practice" | "wrong";

type ArticleItem = {
  id: number;
  views: number;
  title: string;
  category: string;
  date: string;
  source: string;
  content: string;
  type: ResourceType;
  cover?: string;
  fileName?: string;
  fileExt?: "pdf" | "xls" | "doc";
  duration?: string;
};

type DutyItem = {
  id: number;
  subTitle: string;
  title: string;
  date: string;
  views: number;
  source: string;
  fileExt: "pdf";
};

type BookItem = {
  id: number;
  title: string;
  coverStyle: "green" | "blue" | "orange" | "cyan";
  views: number;
  author: string;
  publisher: string;
  totalPages: number;
};

type PracticeItem = {
  id: number;
  title: string;
  desc: string;
  done: number;
  total: number;
  accuracy?: number;
};

type ExamItem = {
  id: number;
  title: string;
  total: number;
  duration: number;
};

type MessageItem = {
  id: number;
  type: "notice" | "safe";
  title: string;
  content: string;
  time: string;
  unread: boolean;
  category: string;
  publishUnit: string;
  detail: string;
};

type ProfileForm = {
  idCard: string;
  realName: string;
  gender: Gender;
  company: string;
  department: string;
  position: string;
};

const COMPANY_OPTIONS = ["晋城公司", "古书院矿", "寺河矿", "成庄矿"];
const DEPARTMENT_OPTIONS = ["安全管理部", "生产技术部", "机电运输部", "综合办公室"];
const POSITION_OPTIONS = ["科员", "主管", "副部长", "部长"];

const DEFAULT_PROFILE: ProfileForm = {
  idCard: "",
  realName: "",
  gender: "",
  company: "",
  department: "",
  position: "",
};

const HOME_TABS = ["推荐", "安全文化", "三基建设", "警示教育", "监查考核", "安全动态"];

const HOME_ARTICLES: ArticleItem[] = [
  {
    id: 1,
    views: 1286,
    type: "articleText",
    title: "山西煤炭运销集团晋城有限公司关于加强2025年安全生产工作的决定",
    category: "安全动态",
    date: "2025-12-3",
    source: "晋城公司",
    content: "为进一步压紧压实安全生产责任，持续提升安全自主管理能力，现就加强2025年安全生产工作作出相关部署。各单位需结合实际，完善责任体系、强化隐患治理、推进标准化建设。",
  },
  {
    id: 2,
    views: 973,
    type: "articleImage",
    title: "晋能控股集团有限公司关于深入推进重点领域隐患排查整治全力加强当前火灾防控工作的通知",
    category: "安全动态",
    date: "2025-11-30",
    source: "晋能控股集团",
    cover: "/mnt/data/bf99a893-4611-42f4-8c18-594715ee317d.png",
    content: "各单位要围绕重点区域、重点岗位、重点时段开展火灾风险排查，建立问题清单、责任清单和整改清单，确保隐患闭环治理。",
  },
  {
    id: 3,
    views: 642,
    type: "file",
    title: "晋城公司2025年重大隐患台账.xls",
    category: "三基建设",
    date: "2025-11-19",
    source: "安全管理部",
    fileName: "晋城公司2025年重大隐患台账.xls",
    fileExt: "xls",
    content: "本台账用于记录重大隐患排查、整改、验收及销号情况，便于各级管理人员跟踪整改进度。",
  },
  {
    id: 4,
    views: 421,
    type: "articleImage",
    title: "安全文化建设示范班组经验材料",
    category: "安全文化",
    date: "2025-10-21",
    source: "安全文化专栏",
    cover: "/mnt/data/bf99a893-4611-42f4-8c18-594715ee317d.png",
    content: "通过班前会宣贯、岗位风险提示、案例复盘等方式，推动安全文化融入日常管理。",
  },
  {
    id: 5,
    views: 2204,
    type: "videoText",
    title: "动火作业和保温材料火灾警示片",
    category: "警示教育",
    date: "2025-09-12",
    source: "警示教育中心",
    cover: "/mnt/data/bf99a893-4611-42f4-8c18-594715ee317d.png",
    duration: "08:26",
    content: "本警示片围绕动火作业审批、现场监护、可燃物清理和应急处置等环节开展案例警示。",
  },
  {
    id: 6,
    views: 365,
    type: "articleText",
    title: "监查考核问题整改闭环管理要求",
    category: "监查考核",
    date: "2025-08-16",
    source: "监查考核组",
    content: "检查发现问题必须明确责任人、整改措施、完成时限，并按期复查验收，确保问题整改形成闭环。",
  },
  {
    id: 7,
    views: 1780,
    type: "videoOnly",
    title: "山西长治王家峪煤业有限公司事故警示教育视频",
    category: "警示教育",
    date: "2025-07-28",
    source: "警示教育中心",
    cover: "/mnt/data/bf99a893-4611-42f4-8c18-594715ee317d.png",
    duration: "12:03",
    content: "纯视频资源详情页，可用于播放警示教育视频。",
  },
  {
    id: 8,
    views: 815,
    type: "file",
    title: "采煤机司机_岗位标准化作业标准.pdf",
    category: "三基建设",
    date: "2025-07-05",
    source: "生产技术部",
    fileName: "采煤机司机_岗位标准化作业标准.pdf",
    fileExt: "pdf",
    content: "岗位标准化作业标准文件，包含岗位流程、风险辨识、操作规范等内容。",
  },
];

const DUTY_ITEMS: DutyItem[] = [
  { id: 1, subTitle: "采煤机司机", title: "采煤机司机_位标准化作业标准", date: "2025-07", views: 328, source: "生产技术部", fileExt: "pdf" },
  { id: 2, subTitle: "刮板输送机司机", title: "刮板输送机司机_位标准化作业标准", date: "2025-07", views: 276, source: "生产技术部", fileExt: "pdf" },
  { id: 3, subTitle: "转载机、破碎机司机", title: "转载机(破碎机)司机_位标准化作业标准", date: "2025-07", views: 241, source: "生产技术部", fileExt: "pdf" },
  { id: 4, subTitle: "胶带输送机司机", title: "胶带输送机司机_位标准化作业标准", date: "2025-07", views: 198, source: "生产技术部", fileExt: "pdf" },
  { id: 5, subTitle: "乳化液泵站司机", title: "乳化液泵站司机_位标准化作业标准", date: "2025-07", views: 186, source: "生产技术部", fileExt: "pdf" },
];

const BOOK_ITEMS: BookItem[] = [
  { id: 1, title: "《煤矿安全》", coverStyle: "green", views: 1320, author: "吴大伟 / 张伟民主编", publisher: "煤炭工业出版社", totalPages: 186 },
  { id: 2, title: "《煤矿安全相关法律法规》", coverStyle: "blue", views: 986, author: "刘国辉 / 李向春", publisher: "中国矿业大学出版社", totalPages: 240 },
  { id: 3, title: "《机电安全工程》", coverStyle: "orange", views: 754, author: "刘双跃", publisher: "煤炭工业出版社", totalPages: 212 },
  { id: 4, title: "《安全员专业管理实务》", coverStyle: "cyan", views: 621, author: "郭玉平", publisher: "中国矿业出版社", totalPages: 168 },
];

const PRACTICE_ITEMS: PracticeItem[] = [
  { id: 1, title: "公共安全知识基础练习", desc: "精选核心基础知识点", done: 25, total: 50, accuracy: 38 },
  { id: 2, title: "公共安全知识巩固练习", desc: "固本培元，进一步掌握", done: 0, total: 150 },
  { id: 3, title: "公共安全知识夯实练习", desc: "融会贯通，深入理解", done: 0, total: 125 },
  { id: 4, title: "公共安全知识提升练习", desc: "手到擒来，学会举一反三", done: 0, total: 80 },
];

const EXAM_ITEMS: ExamItem[] = [
  { id: 1, title: "2025年度第三季度执法检查-安全必备知识抽查", total: 30, duration: 7200 },
  { id: 2, title: "2025年度总结事故案例总结宣传成果检验-事故预防知识测验", total: 30, duration: 7200 },
];

const MESSAGE_ITEMS: MessageItem[] = [
  {
    id: 1,
    type: "notice",
    title: "标题名称",
    content: "2025年12月20日集团将进行安全抽检",
    time: "12:00",
    unread: false,
    category: "通知公告",
    publishUnit: "晋城公司",
    detail: "这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容",
  },
  {
    id: 2,
    type: "safe",
    title: "安全信息推送",
    content: "2025年11月25日15:55:51发布了挖掘工学“顶板管理”...",
    time: "11:00",
    unread: true,
    category: "安全信息",
    publishUnit: "晋城公司",
    detail: "这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容",
  },
  {
    id: 3,
    type: "notice",
    title: "标题名称",
    content: "2025年12月20日前上报9月份三违台账",
    time: "12:00",
    unread: false,
    category: "通知公告",
    publishUnit: "晋城公司",
    detail: "这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容这是正文内容",
  },
];

const DEMO_TEST_CASES = [
  { account: "first", password: "123456", expected: "首次登录后进入完善基本信息页" },
  { account: "admin", password: "123456", expected: "已审核用户登录后进入首页" },
  { account: "first", afterSubmitProfile: true, expected: "资料提交后再次登录进入审核中页" },
  { account: "admin", openCard: true, expected: "点击首页任意资源卡片后进入详情页，显示分类、来源、发布时间、浏览量、点赞、分享、评论" },
  { tab: "三基建设", expected: "点击三基建设标签后展示三基建设分类资源" },
  { tab: "监查考核", expected: "点击监查考核标签后展示监查考核分类资源" },
  { action: "openDutyList", expected: "点击学习平台岗位责任制后进入岗位责任制列表页，可返回学习平台" },
  { action: "openPractice", expected: "点击学习平台练习模式后进入练习模式列表页，可返回学习平台" },
  { action: "openExamMode", expected: "点击学习平台模拟考模式后进入模拟考列表页，可返回学习平台" },
  { action: "openBookshelf", expected: "点击学习平台书架后进入书架列表页，可返回学习平台" },
  { action: "openBookDetail", expected: "点击书架图书进入PDF在线预览详情页，展示浏览量并记录上次阅读位置" },
];

export default function SafeSelfManagementLoginPage() {
  const logo = "/mnt/data/cb04650f-7ef0-4cb9-853c-b14a0aa1ed75.png";
  const heroImage = "/mnt/data/bf99a893-4611-42f4-8c18-594715ee317d.png";

  const [screen, setScreen] = useState<Screen>("login");
  const [mode, setMode] = useState<LoginMode>("password");
  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<FeedbackType>("");
  const [policyOpen, setPolicyOpen] = useState<PolicyType>(null);
  const [countdown, setCountdown] = useState(0);
  const [profileForm, setProfileForm] = useState<ProfileForm>(DEFAULT_PROFILE);
  const [profileError, setProfileError] = useState("");
  const [profileSubmitting, setProfileSubmitting] = useState(false);
  const [pendingAccounts, setPendingAccounts] = useState<string[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [selectedDuty, setSelectedDuty] = useState<DutyItem | null>(null);
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);
  const [selectedPractice, setSelectedPractice] = useState<PracticeItem | null>(null);
  const [selectedExam, setSelectedExam] = useState<ExamItem | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<MessageItem | null>(null);
  const [examAnalysisMode, setExamAnalysisMode] = useState<"all" | "wrong">("all");
  const [bookProgressMap, setBookProgressMap] = useState<Record<number, number>>({});
  const [userAvatarText, setUserAvatarText] = useState("USER");
  const [userNickname, setUserNickname] = useState("陌笙");
  const [userPhone, setUserPhone] = useState("17759712388");

  const isCode = mode === "code";

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = window.setInterval(() => {
      setCountdown((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [countdown]);

  const submitDisabled = useMemo(() => {
    if (loading) return true;
    if (!account.trim()) return true;
    return isCode ? !code.trim() : !password.trim();
  }, [account, code, isCode, loading, password]);

  const showFeedback = (type: FeedbackType, text: string) => {
    setMessageType(type);
    setMessage(text);
  };

  const clearFeedback = () => showFeedback("", "");

  const resolveMockUserStatus = (normalizedAccount: string): MockUserStatus | null => {
    if (pendingAccounts.includes(normalizedAccount)) return "pendingReview";
    if (["first", "firstuser", "newuser"].includes(normalizedAccount)) return "firstLogin";
    if (["admin", "approved", "user01"].includes(normalizedAccount)) return "approved";
    return null;
  };

  const handleSwitchMode = () => {
    setMode((prev) => (prev === "code" ? "password" : "code"));
    clearFeedback();
  };

  const handleLogin = () => {
    const normalizedAccount = account.trim().toLowerCase();
    const normalizedPassword = password.trim();
    const normalizedCode = code.trim();

    if (!normalizedAccount) return showFeedback("error", "请输入账号");
    if (!agreed) return showFeedback("error", "请先阅读并同意用户协议与隐私政策");
    if (isCode && !normalizedCode) return showFeedback("error", "请输入验证码");
    if (!isCode && !normalizedPassword) return showFeedback("error", "请输入密码");

    setLoading(true);
    clearFeedback();

    window.setTimeout(() => {
      setLoading(false);
      const status = resolveMockUserStatus(normalizedAccount);

      if (!status) return showFeedback("error", "账号不存在或未开通权限");
      if (isCode && normalizedCode !== "123456") return showFeedback("error", "验证码不正确，请重新输入");
      if (!isCode && normalizedPassword !== "123456") return showFeedback("error", "账号或密码错误");

      showFeedback("success", status === "firstLogin" ? "首次登录，请先完善基本信息" : status === "pendingReview" ? "账号资料审核中" : "登录成功");

      window.setTimeout(() => {
        setScreen(status === "firstLogin" ? "profile" : status === "pendingReview" ? "pending" : "home");
        clearFeedback();
      }, 500);
    }, 800);
  };

  const handleSendCode = () => {
    if (!account.trim()) return showFeedback("error", "请先输入账号");
    if (countdown > 0) return;
    showFeedback("success", "验证码已发送（演示）");
    setCountdown(60);
  };

  const updateProfileField = <K extends keyof ProfileForm>(key: K, value: ProfileForm[K]) => {
    setProfileForm((prev) => ({ ...prev, [key]: value }));
    setProfileError("");
  };

  const handleIdRecognition = () => {
    if (profileForm.idCard.length !== 18) {
      setProfileError("请输入18位身份证号码后再进行拍照识别");
      return;
    }
    updateProfileField("realName", "张三");
    updateProfileField("gender", Number(profileForm.idCard[16]) % 2 === 0 ? "女" : "男");
  };

  const handleProfileSubmit = () => {
    const { idCard, realName, gender, company, department, position } = profileForm;
    if (!/^\d{17}[\dXx]$/.test(idCard.trim())) return setProfileError("请输入正确的18位身份证号码");
    if (!realName.trim()) return setProfileError("请先完成身份证识别，回显真实姓名");
    if (!gender) return setProfileError("请先完成身份证识别，回显性别");
    if (!company) return setProfileError("请选择所属单位");
    if (!department) return setProfileError("请选择所属部门");
    if (!position) return setProfileError("请选择职务");

    setProfileSubmitting(true);
    setProfileError("");

    window.setTimeout(() => {
      setProfileSubmitting(false);
      const normalizedAccount = account.trim().toLowerCase();
      if (normalizedAccount) setPendingAccounts((prev) => (prev.includes(normalizedAccount) ? prev : [...prev, normalizedAccount]));
      setScreen("pending");
    }, 900);
  };

  const resetToLogin = () => {
    setScreen("login");
    setAccount("");
    setPassword("");
    setCode("");
    setAgreed(false);
    setProfileForm(DEFAULT_PROFILE);
    setProfileError("");
    setSelectedArticle(null);
    setSelectedDuty(null);
    setSelectedBook(null);
    setSelectedPractice(null);
    setSelectedExam(null);
    setSelectedMessage(null);
    clearFeedback();
  };

  const backToHome = () => {
    setSelectedArticle(null);
    setSelectedDuty(null);
    setSelectedBook(null);
    setSelectedPractice(null);
    setSelectedExam(null);
    setScreen("home");
  };

  const openLearningPlatform = () => {
    setSelectedArticle(null);
    setSelectedDuty(null);
    setSelectedBook(null);
    setSelectedPractice(null);
    setSelectedExam(null);
    setScreen("learning");
  };

  const openPersonalCenter = () => {
    setSelectedArticle(null);
    setSelectedDuty(null);
    setSelectedBook(null);
    setSelectedPractice(null);
    setSelectedExam(null);
    setScreen("personalCenter");
  };

  const openMessageCenter = () => {
    setSelectedMessage(null);
    setScreen("messageCenter");
  };

  const openMessageDetail = (message: MessageItem) => {
    setSelectedMessage(message);
    setScreen("messageDetail");
  };

  const openPointsCenter = () => {
    setScreen("pointsCenter");
  };

  const openMyStudy = () => {
    setScreen("myStudy");
  };

  const openMyCertificates = () => {
    setScreen("myCertificates");
  };

  const openMySafetyDuty = () => {
    setScreen("mySafetyDuty");
  };

  const openMyFavorites = () => {
    setScreen("myFavorites");
  };

  const openMyViolationInfo = () => {
    setScreen("myViolationInfo");
  };

  const openSettings = () => {
    setScreen("settings");
  };

  const openPersonalInfo = () => {
    setScreen("personalInfo");
  };

  const openPrivacyPolicy = () => {
    setScreen("privacyPolicy");
  };

  const openAboutUs = () => {
    setScreen("aboutUs");
  };

  const openEditNickname = () => {
    setScreen("editNickname");
  };

  const openEditPhone = () => {
    setScreen("editPhone");
  };

  const openAddCertificate = () => {
    setScreen("addCertificate");
  };

  const openUpdateCertificate = () => {
    setScreen("updateCertificate");
  };

  const openMyPoints = () => {
    setScreen("myPoints");
  };

  const openPointsRules = () => {
    setScreen("pointsRules");
  };

  const openRedemptionRecord = () => {
    setScreen("redemptionRecord");
  };

  const openPointsMall = () => {
    setScreen("pointsMall");
  };

  const openPractice = () => {
    setSelectedArticle(null);
    setSelectedDuty(null);
    setSelectedBook(null);
    setSelectedPractice(null);
    setScreen("practice");
  };

  const openExamMode = () => {
    setSelectedArticle(null);
    setSelectedDuty(null);
    setSelectedBook(null);
    setSelectedPractice(null);
    setSelectedExam(null);
    setScreen("examMode");
  };

  const openExamQuestion = (exam: ExamItem) => {
    setSelectedExam(exam);
    setScreen("examQuestion");
  };

  const openPracticeQuestion = (practice: PracticeItem) => {
    setSelectedPractice(practice);
    setScreen("practiceQuestion");
  };

  const openDutyList = () => {
    setSelectedArticle(null);
    setSelectedDuty(null);
    setScreen("dutyList");
  };

  const openBookshelf = () => {
    setSelectedArticle(null);
    setSelectedDuty(null);
    setSelectedBook(null);
    setScreen("bookshelf");
  };

  const openBookDetail = (book: BookItem) => {
    setSelectedBook(book);
    setScreen("bookDetail");
  };

  const updateBookProgress = (bookId: number, page: number) => {
    setBookProgressMap((prev) => ({ ...prev, [bookId]: page }));
  };

  const openDutyDetail = (item: DutyItem) => {
    setSelectedDuty(item);
    setScreen("dutyDetail");
  };

  const openArticleDetail = (article: ArticleItem) => {
    setSelectedArticle(article);
    setScreen("detail");
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f5] p-4">
      <div className="relative h-[844px] w-[390px] overflow-hidden rounded-[34px] bg-[#f6f6f6] shadow-2xl">
        {screen === "login" && (
          <LoginScreen
            logo={logo}
            account={account}
            password={password}
            code={code}
            agreed={agreed}
            loading={loading}
            message={message}
            messageType={messageType}
            submitDisabled={submitDisabled}
            countdown={countdown}
            policyOpen={policyOpen}
            isCode={isCode}
            demoCases={DEMO_TEST_CASES}
            onAccountChange={setAccount}
            onPasswordChange={setPassword}
            onCodeChange={setCode}
            onToggleAgree={() => setAgreed((prev) => !prev)}
            onSwitchMode={handleSwitchMode}
            onLogin={handleLogin}
            onSendCode={handleSendCode}
            onOpenPolicy={setPolicyOpen}
            onClosePolicy={() => setPolicyOpen(null)}
          />
        )}
        {screen === "profile" && <ProfileScreen value={profileForm} error={profileError} submitting={profileSubmitting} onBack={resetToLogin} onChange={updateProfileField} onRecognize={handleIdRecognition} onSubmit={handleProfileSubmit} />}
        {screen === "pending" && <PendingScreen onBackHome={resetToLogin} />}
        {screen === "home" && <HomeScreen logo={logo} heroImage={heroImage} onLogout={resetToLogin} onOpenLearning={openLearningPlatform} onOpenProfile={openPersonalCenter} onOpenDetail={openArticleDetail} />}
        {screen === "learning" && <LearningPlatformScreen onOpenHome={backToHome} onOpenProfile={openPersonalCenter} onOpenPractice={openPractice} onOpenExamMode={openExamMode} onOpenDutyList={openDutyList} onOpenBookshelf={openBookshelf} />}
        {screen === "personalCenter" && <PersonalCenterScreen onOpenHome={backToHome} onOpenLearning={openLearningPlatform} onOpenMessageCenter={openMessageCenter} onOpenPointsCenter={openPointsCenter} onOpenMyStudy={openMyStudy} onOpenMyCertificates={openMyCertificates} onOpenMySafetyDuty={openMySafetyDuty} onOpenMyFavorites={openMyFavorites} onOpenMyViolationInfo={openMyViolationInfo} onOpenSettings={openSettings} />}
        {screen === "settings" && <SettingsScreen onBack={openPersonalCenter} onOpenPersonalInfo={openPersonalInfo} onOpenPrivacyPolicy={openPrivacyPolicy} onOpenAboutUs={openAboutUs} />}
        {screen === "privacyPolicy" && <AgreementTextScreen title="隐私政策" heading="这是一个标题" onBack={openSettings} />}
        {screen === "aboutUs" && <AgreementTextScreen title="关于我们" heading="这是一个标题" onBack={openSettings} />}
        {screen === "personalInfo" && <PersonalInfoScreen avatarText={userAvatarText} nickname={userNickname} phone={userPhone} onBack={openSettings} onChangeAvatar={() => setUserAvatarText(userAvatarText === "USER" ? "ZXC" : "USER")} onOpenEditNickname={openEditNickname} onOpenEditPhone={openEditPhone} />}
        {screen === "editNickname" && <EditTextScreen title="修改昵称" label="昵称" value={userNickname} placeholder="请输入昵称" onBack={openPersonalInfo} onSave={(value) => { setUserNickname(value || userNickname); setScreen("personalInfo"); }} />}
        {screen === "editPhone" && <EditTextScreen title="修改手机号" label="手机号" value={userPhone} placeholder="请输入手机号" onBack={openPersonalInfo} onSave={(value) => { setUserPhone(value || userPhone); setScreen("personalInfo"); }} />}
        {screen === "myViolationInfo" && <MyViolationInfoScreen onBack={openPersonalCenter} />}
        {screen === "myFavorites" && <MyFavoritesScreen onBack={openPersonalCenter} onOpenArticle={openArticleDetail} />}
        {screen === "mySafetyDuty" && <MySafetyDutyScreen onBack={openPersonalCenter} />}
        {screen === "myCertificates" && <MyCertificatesScreen onBack={openPersonalCenter} onAdd={openAddCertificate} onUpdate={openUpdateCertificate} />}
        {screen === "addCertificate" && <CertificateFormScreen mode="add" onBack={openMyCertificates} />}
        {screen === "updateCertificate" && <CertificateFormScreen mode="update" onBack={openMyCertificates} />}
        {screen === "myStudy" && <MyStudyScreen onBack={openPersonalCenter} />}
        {screen === "pointsCenter" && <PointsCenterScreen onBack={openPersonalCenter} onOpenMyPoints={openMyPoints} onOpenRedemptionRecord={openRedemptionRecord} onOpenPointsMall={openPointsMall} />}
        {screen === "pointsMall" && <PointsMallScreen onBack={openPointsCenter} />}
        {screen === "redemptionRecord" && <RedemptionRecordScreen onBack={openPointsCenter} />}
        {screen === "myPoints" && <MyPointsScreen onBack={openPointsCenter} onOpenRules={openPointsRules} />}
        {screen === "pointsRules" && <PointsRulesScreen onBack={openMyPoints} />}
        {screen === "messageCenter" && <MessageCenterScreen onBack={openPersonalCenter} onOpenDetail={openMessageDetail} />}
        {screen === "messageDetail" && selectedMessage && <MessageDetailScreen message={selectedMessage} onBack={openMessageCenter} />}
        {screen === "examMode" && <ExamModeScreen onBack={openLearningPlatform} onStartExam={openExamQuestion} />}
        {screen === "examQuestion" && selectedExam && <ExamQuestionScreen exam={selectedExam} onBack={openExamMode} onSubmit={() => setScreen("examScore")} />}
        {screen === "examScore" && selectedExam && <ExamScoreScreen exam={selectedExam} onBack={openExamMode} onOpenAnalysis={(mode) => { setExamAnalysisMode(mode); setScreen("examAnalysis"); }} />}
        {screen === "examAnalysis" && selectedExam && <ExamAnalysisScreen exam={selectedExam} mode={examAnalysisMode} onBack={() => setScreen("examScore")} />}
        {screen === "practice" && <PracticeModeScreen onBack={openLearningPlatform} onOpenQuestion={openPracticeQuestion} />}
        {screen === "practiceQuestion" && selectedPractice && <PracticeQuestionScreen practice={selectedPractice} onBack={openPractice} />}
        {screen === "bookshelf" && <BookshelfScreen onBack={openLearningPlatform} onOpenDetail={openBookDetail} />}
        {screen === "bookDetail" && selectedBook && <BookDetailScreen book={selectedBook} initialPage={bookProgressMap[selectedBook.id] || 1} onBack={openBookshelf} onProgressChange={updateBookProgress} />}
        {screen === "dutyList" && <DutyListScreen onBack={openLearningPlatform} onOpenDetail={openDutyDetail} />}
        {screen === "dutyDetail" && selectedDuty && <DutyDetailScreen item={selectedDuty} onBack={openDutyList} />}
        {screen === "detail" && selectedArticle && <ArticleDetailScreen article={selectedArticle} onBack={backToHome} />}
      </div>
    </div>
  );
}

type LoginScreenProps = {
  logo: string;
  account: string;
  password: string;
  code: string;
  agreed: boolean;
  loading: boolean;
  message: string;
  messageType: FeedbackType;
  submitDisabled: boolean;
  countdown: number;
  policyOpen: PolicyType;
  isCode: boolean;
  demoCases: typeof DEMO_TEST_CASES;
  onAccountChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onCodeChange: (value: string) => void;
  onToggleAgree: () => void;
  onSwitchMode: () => void;
  onLogin: () => void;
  onSendCode: () => void;
  onOpenPolicy: (type: PolicyType) => void;
  onClosePolicy: () => void;
};

function LoginScreen({ logo, account, password, code, agreed, loading, message, messageType, submitDisabled, countdown, policyOpen, isCode, demoCases, onAccountChange, onPasswordChange, onCodeChange, onToggleAgree, onSwitchMode, onLogin, onSendCode, onOpenPolicy, onClosePolicy }: LoginScreenProps) {
  return (
    <>
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #f5cdb8 0%, #f6e4db 18%, #efefef 40%, #f8f8f8 100%)" }} />
      <div className="absolute inset-x-0 top-0 h-[280px] bg-[radial-gradient(circle_at_top,#f2c7b1_0%,rgba(242,199,177,0.6)_30%,rgba(255,255,255,0)_70%)]" />
      <StatusBar time="12:45" />
      <div className="relative z-10 flex h-full flex-col items-center px-6 pt-[120px]">
        <img src={logo} alt="晋能控股晋城公司" className="h-[110px] w-[110px] rounded-[24px] object-cover" />
        <div className="mt-3 flex justify-center"><img src={logo} alt="晋能控股晋城公司" className="w-[220px] object-contain" /></div>
        <div className="mt-[90px] w-full space-y-6 px-[4px]">
          <InputRow value={account} onChange={onAccountChange} placeholder="请输入账号" icon={<UserIcon />} />
          {isCode ? (
            <div className="flex gap-3">
              <div className="flex-1"><InputRow value={code} onChange={onCodeChange} placeholder="请输入验证码" icon={<ShieldIcon />} /></div>
              <button type="button" onClick={onSendCode} disabled={countdown > 0} className={`h-[56px] whitespace-nowrap rounded-full px-4 text-[14px] font-semibold transition ${countdown > 0 ? "bg-[#eee] text-[#999]" : "bg-[#fff3ec] text-[#ff5b0a] active:scale-[0.98]"}`}>{countdown > 0 ? `${countdown}s` : "获取验证码"}</button>
            </div>
          ) : (
            <InputRow value={password} onChange={onPasswordChange} placeholder="请输入密码" icon={<EyeOffIcon />} type="password" />
          )}
        </div>
        {message ? <div className={`mt-4 w-full rounded-2xl px-4 py-3 text-[14px] ${messageType === "error" ? "bg-[#fff2f0] text-[#d4380d]" : "bg-[#f6ffed] text-[#389e0d]"}`}>{message}</div> : null}
        <div className="mt-3 w-full rounded-2xl bg-[#fff7e6] px-4 py-3 text-[12px] leading-5 text-[#8c5a00]">演示账号：<span className="font-semibold">{demoCases[0].account} / 123456</span>；已审核用户<span className="font-semibold"> admin / 123456</span>。提交资料后再次登录进入审核中页。</div>
        <button type="button" onClick={onLogin} disabled={submitDisabled} className={`mt-[24px] h-[56px] w-full rounded-full text-[22px] font-bold tracking-[10px] text-white transition ${submitDisabled ? "cursor-not-allowed bg-[#ffb58f] shadow-none" : "bg-[linear-gradient(90deg,#ff5b0a_0%,#f26e1d_100%)] shadow-[0_8px_16px_rgba(255,107,24,0.25)] active:scale-[0.99]"}`}>{loading ? "登录中..." : "登 录"}</button>
        <button type="button" onClick={onSwitchMode} className="mt-9 text-[18px] font-semibold tracking-[1px] text-[#333]">{isCode ? "账号密码登录" : "验证码登录"}</button>
        <div className="mt-auto mb-[70px] flex items-center justify-center text-[14px] text-[#666]">
          <button type="button" aria-label={agreed ? "取消同意协议" : "同意协议"} onClick={onToggleAgree} className={`mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full border-[2px] ${agreed ? "border-[#ff6a18] bg-[#ff6a18]" : "border-[#bbb] bg-transparent"}`}>{agreed ? <span className="h-2 w-2 rounded-full bg-white" /> : null}</button>
          <span>我已阅读并同意</span><button type="button" onClick={() => onOpenPolicy("user")} className="mx-1 cursor-pointer text-[#2f86ff]">《用户协议》</button><span>与</span><button type="button" onClick={() => onOpenPolicy("privacy")} className="ml-1 cursor-pointer text-[#2f86ff]">《隐私政策》</button>
        </div>
        <HomeIndicator />
        {policyOpen ? (
          <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClosePolicy}>
            <div className="max-h-[70%] w-full overflow-y-auto rounded-t-3xl bg-white p-6" onClick={(event) => event.stopPropagation()}>
              <div className="mb-4 flex items-center justify-between"><div className="text-[18px] font-bold">{policyOpen === "user" ? "用户协议" : "隐私政策"}</div><button type="button" onClick={onClosePolicy} className="text-[16px] text-[#999]">关闭</button></div>
              <div className="space-y-3 text-[14px] leading-6 text-[#333]"><p>这里是{policyOpen === "user" ? "用户协议" : "隐私政策"}内容示例。</p><p>用于后续替换为真实协议内容。</p><p>你可以在后台配置或通过接口加载。</p></div>
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}

function ProfileScreen({ value, error, submitting, onBack, onChange, onRecognize, onSubmit }: { value: ProfileForm; error: string; submitting: boolean; onBack: () => void; onChange: <K extends keyof ProfileForm>(key: K, value: ProfileForm[K]) => void; onRecognize: () => void; onSubmit: () => void }) {
  return (
    <div className="flex h-full flex-col bg-[#e9e9e9]">
      <TopNav title="基本信息完善" onBack={onBack} />
      <div className="flex-1 overflow-y-auto">
        <InfoRow label="身份证号码" required><div className="flex items-center gap-[10px]"><input value={value.idCard} onChange={(event) => onChange("idCard", event.target.value.replace(/[^\dxX]/g, "").slice(0, 18))} placeholder="请输入" className="h-[34px] w-[178px] border border-[#e4e4e4] bg-white px-3 text-right text-[16px] font-medium text-[#8f8f8f] outline-none placeholder:text-[#b7b7b7]" /><button type="button" onClick={onRecognize} className="flex flex-col items-center text-[#6c6c6c]"><span className="flex h-[34px] w-[34px] items-center justify-center rounded-[3px] bg-[#6d6d6d] text-white shadow-sm"><CameraIcon /></span><span className="mt-[2px] text-[10px] leading-none">拍照识别</span></button></div></InfoRow>
        <InfoRow label="真实姓名" required><span className="text-[16px] font-medium text-[#a7a7a7]">{value.realName || "根据身份证识别自动回显"}</span></InfoRow>
        <InfoRow label="性别" required><span className="text-[16px] font-medium text-[#a7a7a7]">{value.gender || "根据身份证识别自动回显"}</span></InfoRow>
        <InfoRow label="所属单位" required isSelect><ProfileSelect value={value.company} options={COMPANY_OPTIONS} onChange={(next) => onChange("company", next)} /></InfoRow>
        <InfoRow label="所属部门" required isSelect><ProfileSelect value={value.department} options={DEPARTMENT_OPTIONS} onChange={(next) => onChange("department", next)} /></InfoRow>
        <InfoRow label="职务" required isSelect><ProfileSelect value={value.position} options={POSITION_OPTIONS} onChange={(next) => onChange("position", next)} /></InfoRow>
        <div className="px-9 pt-[300px] text-center text-[12px] font-medium leading-7 text-[#b7b7b7]">请填写真实信息，信息提交后所属单位将进行审核，审核通过<br />才可激活账号～</div>
        {error ? <div className="mx-5 mt-3 rounded-xl bg-[#fff2f0] px-4 py-3 text-[13px] text-[#d4380d]">{error}</div> : null}
        <div className="px-5 pb-[30px] pt-[24px]"><button type="button" onClick={onSubmit} className="h-[50px] w-full rounded-[10px] bg-[linear-gradient(90deg,#b73d1b_0%,#ef3508_100%)] text-[18px] font-semibold tracking-[1px] text-white shadow-[0_3px_8px_rgba(207,62,19,0.15)]">{submitting ? "提交中..." : "提交"}</button></div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function ProfileSelect({ value, options, onChange }: { value: string; options: string[]; onChange: (value: string) => void }) {
  return <select value={value} onChange={(event) => onChange(event.target.value)} className="appearance-none bg-transparent pr-1 text-[16px] font-semibold text-[#111] outline-none"><option value="">请选择</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select>;
}

function PendingScreen({ onBackHome }: { onBackHome: () => void }) {
  return <div className="flex h-full flex-col bg-[#f5f5f5]"><TopNav title="提交成功" onBack={onBackHome} /><div className="flex flex-1 flex-col items-center justify-center px-8 text-center"><div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#eaf8e8] text-[#36a855]"><CheckIcon /></div><div className="text-[24px] font-bold text-[#222]">基本信息已提交</div><div className="mt-4 text-[15px] leading-7 text-[#888]">当前账号状态为审核中，所属单位审核通过后才可使用小程序，请耐心等待审核结果。</div><button type="button" onClick={onBackHome} className="mt-10 h-[52px] w-full rounded-full bg-[linear-gradient(90deg,#b73f1c_0%,#e53c0a_100%)] text-[18px] font-semibold text-white">返回登录页</button></div><HomeIndicator /></div>;
}

function HomeScreen({ logo, heroImage, onLogout, onOpenLearning, onOpenProfile, onOpenDetail }: { logo: string; heroImage: string; onLogout: () => void; onOpenLearning: () => void; onOpenProfile: () => void; onOpenDetail: (article: ArticleItem) => void }) {
  const [activeTab, setActiveTab] = useState(HOME_TABS[0]);
  const visibleArticles = HOME_ARTICLES.filter((article) => activeTab === "推荐" || article.category === activeTab);

  return (
    <div className="flex h-full flex-col bg-[#f3f3f3]">
      <div className="bg-[linear-gradient(180deg,#c33a16_0%,#d63b0f_100%)] px-4 pb-[14px] pt-[26px] text-white"><HeaderStatus /><div className="relative mt-[18px] flex items-center justify-center"><div className="text-[20px] font-bold tracking-[1px]">首页</div><button type="button" onClick={onLogout} className="absolute right-0 flex h-[30px] items-center rounded-full bg-white/25 px-3 text-[12px]"><span>•••</span><span className="mx-2 h-[14px] w-px bg-white/40" /><span>◎</span></button></div></div>
      <div className="flex-1 overflow-y-auto pb-[105px]">
        <div className="flex items-center gap-2 bg-white px-4 py-3"><img src={logo} alt="晋能控股晋城公司" className="h-[20px] w-[88px] object-contain" /><div className="flex h-[30px] flex-1 items-center rounded-full bg-[#f5f5f5] px-3"><input className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-[#b8b8b8]" placeholder="请输入关键词" /><span className="text-[13px] text-[#c33a16]">搜索</span></div></div>
        <div className="sticky top-0 z-20 overflow-x-auto bg-white shadow-[0_1px_0_rgba(0,0,0,0.04)]"><div className="flex gap-[22px] whitespace-nowrap pl-4 pr-6 text-[15px] text-[#333]">{HOME_TABS.map((tab) => <button type="button" key={tab} onClick={() => setActiveTab(tab)} className={`relative shrink-0 py-[12px] ${tab === activeTab ? "font-semibold text-[#222]" : "text-[#555]"}`}>{tab}{tab === activeTab ? <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#e1321a]" /> : null}</button>)}</div></div>
        <div className="px-4 pt-3"><img src={heroImage} alt="banner" className="h-[150px] w-full rounded-[4px] object-cover" /></div>
        {visibleArticles.map((article) => <ResourceCard key={article.id} article={article} onClick={() => onOpenDetail(article)} />)}
        {visibleArticles.length === 0 ? <div className="mx-4 mt-8 rounded-[8px] bg-white py-10 text-center text-[14px] text-[#999]">暂无内容</div> : null}
      </div>
      <BottomTabBar active="home" onOpenHome={() => {}} onOpenLearning={onOpenLearning} onOpenProfile={onOpenProfile} />
    </div>
  );
}

function LearningPlatformScreen({ onOpenHome, onOpenProfile, onOpenPractice, onOpenExamMode, onOpenDutyList, onOpenBookshelf }: { onOpenHome: () => void; onOpenProfile: () => void; onOpenPractice: () => void; onOpenExamMode: () => void; onOpenDutyList: () => void; onOpenBookshelf: () => void }) {
  const actions = [
    { title: "练习模式", bg: "bg-[linear-gradient(135deg,#28106b_0%,#1c5a92_100%)]" },
    { title: "模拟考模式", bg: "bg-[linear-gradient(135deg,#a4636c_0%,#685291_100%)]" },
    { title: "岗位责任制", bg: "bg-[linear-gradient(135deg,#213d62_0%,#082b50_100%)]" },
    { title: "书架", bg: "bg-[linear-gradient(135deg,#9b6337_0%,#4f2d18_100%)]" },
  ];
  const ranks = [
    { rank: "01", unit: "大通煤矿", name: "师夏青", score: "800.2", color: "bg-[#6c8df6]" },
    { rank: "02", unit: "盖州煤矿", name: "金永嘉", score: "750.0", color: "bg-[#58bf9b]" },
    { rank: "03", unit: "大通煤矿", name: "朱雨儿", score: "700.0", color: "bg-[#f1d6a9]" },
    { rank: "04", unit: "野川煤矿", name: "谢乐之", score: "650.3", color: "bg-[#6bc6a4]" },
    { rank: "05", unit: "盖州煤矿", name: "邱昊天", score: "600.2", color: "bg-[#54c4a3]" },
    { rank: "06", unit: "盖州煤矿", name: "朱成化", score: "550.0", color: "bg-[#555]" },
  ];

  return (
    <div className="flex h-full flex-col bg-[#f3f3f3]">
      <div className="bg-[linear-gradient(180deg,#c33a16_0%,#d63b0f_100%)] px-4 pb-[24px] pt-[26px] text-white"><HeaderStatus /><div className="relative mt-[21px] flex items-center justify-center"><div className="text-[21px] font-bold tracking-[0.8px]">学习平台</div><div className="absolute right-0 flex h-[30px] items-center rounded-full bg-white/25 px-3 text-[12px]"><span>•••</span><span className="mx-2 h-[14px] w-px bg-white/40" /><span>◎</span></div></div></div>
      <div className="flex-1 overflow-y-auto pb-[110px]">
        <div className="grid grid-cols-2 gap-x-[10px] gap-y-3 px-4 pt-5">{actions.map((item) => <button key={item.title} type="button" onClick={item.title === "练习模式" ? onOpenPractice : item.title === "模拟考模式" ? onOpenExamMode : item.title === "岗位责任制" ? onOpenDutyList : item.title === "书架" ? onOpenBookshelf : undefined} className={`relative h-[60px] overflow-hidden rounded-[3px] ${item.bg} text-white shadow-sm active:scale-[0.99]`}><div className="absolute inset-0 bg-black/10" /><div className="absolute left-0 top-0 h-full w-full opacity-25 bg-[radial-gradient(circle_at_30%_30%,white_0%,transparent_56%)]" /><div className="relative z-10 flex h-full items-center justify-center text-[17px] font-bold tracking-[0.8px]">{item.title}</div></button>)}</div>
        <div className="mx-4 mt-6 rounded-[24px] bg-white px-5 py-5 shadow-[0_1px_0_rgba(0,0,0,0.02)]"><div className="flex items-center justify-between"><div><div className="text-[16px] font-medium text-[#333]">累计学习(小时)</div><div className="mt-5 text-[32px] font-medium leading-none text-[#333]">120.4</div></div><CalendarLargeIcon /></div></div>
        <div className="mx-4 mt-2 rounded-t-[24px] bg-white px-4 pb-4 pt-5 shadow-[0_1px_0_rgba(0,0,0,0.02)]"><div className="mb-4 pl-1 text-[18px] font-bold text-[#d71912]">学习榜单</div><div className="overflow-hidden">{ranks.map((item, index) => <div key={item.rank} className={`flex h-[62px] items-center ${index === 0 ? "rounded-[2px] bg-[linear-gradient(90deg,#e94b00_0%,#ffc33c_100%)]" : "bg-white"}`}><div className={`w-[60px] text-center text-[28px] font-black leading-none ${index === 0 ? "text-[#30343a]" : "text-[#333]"}`}>{item.rank}</div><div className={`mr-4 flex h-[36px] w-[36px] items-center justify-center rounded-full ${item.color} text-white ring-2 ring-[#999]/40`}><UserAvatarIcon /></div><div className="min-w-0 flex-1 text-[15px] leading-[21px] text-[#222]"><div className="truncate">{item.unit}</div><div className="truncate font-medium">{item.name}</div></div><div className="w-[82px] pr-3 text-right text-[24px] font-medium text-[#333]">{item.score}</div></div>)}</div><button type="button" className="mt-3 w-full text-center text-[14px] font-medium text-[#aaa]">加载更多</button></div>
      </div>
      <BottomTabBar active="learning" onOpenHome={onOpenHome} onOpenLearning={() => {}} onOpenProfile={onOpenProfile} />
      <HomeIndicator />
    </div>
  );
}

function BottomTabBar({ active, onOpenHome, onOpenLearning, onOpenProfile }: { active: MainTabKey; onOpenHome: () => void; onOpenLearning: () => void; onOpenProfile: () => void }) {
  const navItems: Array<{ key: MainTabKey; label: string; icon: ReactNode; onClick: () => void }> = [
    { key: "learning", label: "学习平台", icon: <BookNavIcon />, onClick: onOpenLearning },
    { key: "home", label: "首页", icon: <HomeNavIcon />, onClick: onOpenHome },
    { key: "profile", label: "个人中心", icon: <HeartNavIcon />, onClick: onOpenProfile },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 z-40 flex h-[104px] items-center justify-around bg-white shadow-[0_-2px_8px_rgba(0,0,0,0.03)]">
      {navItems.map((item) => {
        const isActive = active === item.key;
        if (item.key === "home") {
          return (
            <button
              key={item.key}
              type="button"
              onClick={item.onClick}
              className={`-mt-4 flex h-[78px] w-[78px] flex-col items-center justify-center rounded-full text-[14px] font-bold shadow-lg active:scale-[0.98] ${isActive ? "bg-[#d81d08] text-white" : "bg-[#e6e6e6] text-[#333] shadow-none"}`}
            >
              <span className="mb-1"><HomeNavIcon /></span>
              <span>首页</span>
            </button>
          );
        }

        return (
          <button
            key={item.key}
            type="button"
            onClick={item.onClick}
            className={`flex h-[64px] w-[90px] flex-col items-center justify-center active:scale-[0.98] ${isActive ? "text-[#d81d08]" : "text-[#222]"}`}
          >
            <span className="flex h-[30px] items-center justify-center">{item.icon}</span>
            <span className="mt-1.5 text-[14px] font-medium leading-none">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function PersonalCenterScreen({ onOpenHome, onOpenLearning, onOpenMessageCenter, onOpenPointsCenter, onOpenMyStudy, onOpenMyCertificates, onOpenMySafetyDuty, onOpenMyFavorites, onOpenMyViolationInfo, onOpenSettings }: { onOpenHome: () => void; onOpenLearning: () => void; onOpenMessageCenter: () => void; onOpenPointsCenter: () => void; onOpenMyStudy: () => void; onOpenMyCertificates: () => void; onOpenMySafetyDuty: () => void; onOpenMyFavorites: () => void; onOpenMyViolationInfo: () => void; onOpenSettings: () => void }) {
  const quickItems = [
    { title: "消息中心", icon: "✉️", badge: "99+", bg: "bg-[#ff4f40]" },
    { title: "积分中心", icon: "◎", badge: "", bg: "bg-[linear-gradient(135deg,#ffc73d_0%,#f1a900_100%)]" },
    { title: "我的学习", icon: "▥", badge: "", bg: "bg-[linear-gradient(135deg,#ff9a3b_0%,#e33816_100%)]" },
  ];
  const services = [
    { title: "我的持证", badge: "存在即将过期证书" },
    { title: "我的三违信息" },
    { title: "我的安全责任制" },
    { title: "我的收藏" },
    { title: "设置" },
  ];

  return (
    <div className="flex h-full flex-col bg-[#f3f3f3]">
      <div className="relative z-0 bg-[linear-gradient(180deg,#c33a16_0%,#d63b0f_100%)] px-4 pb-[34px] pt-[26px] text-white">
        <HeaderStatus />
        <div className="relative mt-[21px] flex items-center justify-center">
          <div className="text-[21px] font-bold tracking-[0.8px]">个人中心</div>
          <div className="absolute right-0 flex h-[30px] items-center rounded-full bg-white/25 px-3 text-[12px]"><span>•••</span><span className="mx-2 h-[14px] w-px bg-white/40" /><span>◎</span></div>
        </div>

        <div className="mt-[30px] flex items-center px-1">
          <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full bg-white text-[17px] font-medium text-[#d71912]">USER</div>
          <div className="ml-4 min-w-0 flex-1">
            <div className="flex items-center gap-3">
              <div className="text-[17px] font-bold leading-none">zxc</div>
              <div className="flex h-[26px] items-center rounded-full bg-white px-3 text-[12px] font-medium text-[#f39a00]">
                <span className="mr-1.5 rounded-[4px] bg-[#ffb000] px-1 text-[10px] text-white">◆</span>我的积分: 820
              </div>
            </div>
            <div className="mt-4 truncate text-[16px] font-semibold leading-none">晋城公司 | 安全环保部 | 部长</div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex-1 overflow-y-auto pb-[112px] pt-3">
        <div className="mx-4 grid grid-cols-3 rounded-[6px] bg-white px-2 py-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          {quickItems.map((item) => (
            <button key={item.title} type="button" onClick={item.title === "消息中心" ? onOpenMessageCenter : item.title === "积分中心" ? onOpenPointsCenter : item.title === "我的学习" ? onOpenMyStudy : undefined} className="relative flex flex-col items-center active:scale-[0.98]">
              <div className={`relative flex h-[54px] w-[54px] items-center justify-center rounded-[8px] text-[27px] text-white ${item.bg}`}>
                <span>{item.icon}</span>
                {item.badge ? <span className="absolute -right-2 -top-2 rounded-full bg-[#d71912] px-1.5 py-[2px] text-[10px] font-bold leading-none text-white">{item.badge}</span> : null}
              </div>
              <div className="mt-2.5 text-[15px] font-medium leading-none text-[#333]">{item.title}</div>
            </button>
          ))}
        </div>

        <div className="mx-4 mt-3 overflow-hidden rounded-[2px] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
          <div className="border-b border-[#eee] px-5 py-3.5 text-[17px] font-bold text-[#d71912]">| 服务中心</div>
          {services.map((item) => (
            <button key={item.title} type="button" onClick={item.title === "我的持证" ? onOpenMyCertificates : item.title === "我的三违信息" ? onOpenMyViolationInfo : item.title === "我的安全责任制" ? onOpenMySafetyDuty : item.title === "我的收藏" ? onOpenMyFavorites : item.title === "设置" ? onOpenSettings : undefined} className="flex h-[54px] w-full items-center border-b border-[#eee] px-5 text-left last:border-b-0 active:bg-[#fafafa]">
              <span className="flex-1 text-[16px] font-medium text-[#333]">{item.title}</span>
              {item.badge ? <span className="mr-3 rounded-full bg-[#ff4b55] px-3 py-1.5 text-[12px] font-semibold leading-none text-white">{item.badge}</span> : null}
              <ChevronRightIcon />
            </button>
          ))}
        </div>
      </div>

      <BottomTabBar active="profile" onOpenHome={onOpenHome} onOpenLearning={onOpenLearning} onOpenProfile={() => {}} />
      <HomeIndicator />
    </div>
  );
}

function SettingsScreen({ onBack, onOpenPersonalInfo, onOpenPrivacyPolicy, onOpenAboutUs }: { onBack: () => void; onOpenPersonalInfo: () => void; onOpenPrivacyPolicy: () => void; onOpenAboutUs: () => void }) {
  const items: Array<{ title: string; icon: ReactNode; onClick: () => void }> = [
    { title: "个人信息", icon: <SettingUserIcon />, onClick: onOpenPersonalInfo },
    { title: "隐私政策", icon: <SettingStarIcon />, onClick: onOpenPrivacyPolicy },
    { title: "关于我们", icon: <SettingAboutIcon />, onClick: onOpenAboutUs },
  ];

  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <TopNav title="设置" onBack={onBack} />
      <div className="flex-1 overflow-y-auto bg-[#f5f5f5]">
        <div className="bg-white">
          {items.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={item.onClick}
              className="flex h-[70px] w-full items-center border-b border-[#eeeeee] px-4 text-left active:bg-[#fafafa]"
            >
              <span className="mr-4 flex h-[28px] w-[28px] items-center justify-center text-[#202430]">{item.icon}</span>
              <span className="flex-1 text-[17px] font-medium text-[#333]">{item.title}</span>
              <ChevronRightIcon />
            </button>
          ))}
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function AgreementTextScreen({ title, heading, onBack }: { title: string; heading: string; onBack: () => void }) {
  const content = "这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例这是一个文本示例。";

  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <TopNav title={title} onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-[22px] pb-8 pt-[24px]">
        <h1 className="text-center text-[20px] font-bold leading-[30px] text-[#333]">{heading}</h1>
        <div className="mt-[22px] text-[17px] font-medium leading-[34px] text-[#333]">
          {content}
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function PersonalInfoScreen({ avatarText, nickname, phone, onBack, onChangeAvatar, onOpenEditNickname, onOpenEditPhone }: { avatarText: string; nickname: string; phone: string; onBack: () => void; onChangeAvatar: () => void; onOpenEditNickname: () => void; onOpenEditPhone: () => void }) {
  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <TopNav title="个人信息" onBack={onBack} />
      <div className="mt-[18px] bg-white">
        <button type="button" onClick={onChangeAvatar} className="flex h-[82px] w-full items-center border-b border-[#eeeeee] px-5 text-left active:bg-[#fafafa]">
          <span className="w-[90px] shrink-0 text-[16px] font-medium text-[#999]">头像</span>
          <span className="flex flex-1 justify-end">
            <span className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#eeeeee] text-[13px] font-medium text-[#126bff]">{avatarText}</span>
          </span>
        </button>

        <button type="button" onClick={onOpenEditNickname} className="flex h-[58px] w-full items-center border-b border-[#eeeeee] px-5 text-left active:bg-[#fafafa]">
          <span className="w-[90px] shrink-0 text-[16px] font-medium text-[#999]">昵称</span>
          <span className="flex-1 text-right text-[16px] font-medium text-[#333]">{nickname}</span>
          <span className="ml-3"><ChevronRightIcon /></span>
        </button>

        <div className="flex h-[58px] w-full items-center px-5">
          <span className="w-[90px] shrink-0 text-[16px] font-medium text-[#999]">手机号</span>
          <span className="flex-1 text-right text-[16px] font-medium text-[#333]">{phone}</span>
          <button type="button" onClick={onOpenEditPhone} className="ml-3 text-[#ef8a00] active:scale-[0.98]" aria-label="编辑手机号"><EditSquareIcon /></button>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function EditTextScreen({ title, label, value, placeholder, onBack, onSave }: { title: string; label: string; value: string; placeholder: string; onBack: () => void; onSave: (value: string) => void }) {
  const [draft, setDraft] = useState(value);
  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <TopNav title={title} onBack={onBack} />
      <div className="mt-[18px] bg-white px-4 py-4">
        <div className="text-[14px] font-medium text-[#777]">{label}</div>
        <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={placeholder} className="mt-3 h-[44px] w-full rounded-[4px] border border-[#eeeeee] bg-white px-3 text-[16px] text-[#333] outline-none placeholder:text-[#aaa]" />
      </div>
      <div className="absolute bottom-[30px] left-0 right-0 px-4">
        <button type="button" onClick={() => onSave(draft.trim())} className="h-[44px] w-full rounded-[6px] bg-[#d93616] text-[16px] font-semibold text-white active:scale-[0.99]">保存</button>
      </div>
      <HomeIndicator />
    </div>
  );
}

function MyViolationInfoScreen({ onBack }: { onBack: () => void }) {
  const [expandedIds, setExpandedIds] = useState<number[]>([]);
  const items = [
    {
      id: 1,
      date: "2025年11月13日8点班",
      status: "未整改",
      statusColor: "red",
      content: "10月27日8点班查看视频发现:综掘队支护工董聪聪，10月26日17时27分左右3026运输掘进面锚索张拉过程中2m范围内有人。违反晋城公司三违管理办法采掘类严重三违第20条",
      nature: "违章作业",
      category: "采掘类",
      level: "严重三违",
      result: "考核安全绩效60%",
      remark: "无",
    },
    {
      id: 2,
      date: "2025年10月27日8点班",
      status: "已整改",
      statusColor: "green",
      content: "10月27日8点班查看视频发现:综掘队支护工董聪聪，10月26日17时27分左右3026运输掘进面锚索张拉过程中2m范围内有人。",
      nature: "违章作业",
      category: "采掘类",
      level: "一般三违",
      result: "已完成安全教育学习",
      remark: "已整改闭环",
    },
  ];

  const toggleExpanded = (id: number) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]));
  };

  return (
    <div className="flex h-full flex-col bg-[#f3f3f3]">
      <TopNav title="我的三违" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-[18px] pb-8 pt-[18px]">
        {items.map((item) => {
          const expanded = expandedIds.includes(item.id);
          const isRed = item.statusColor === "red";
          return (
            <div key={item.id} className="mb-[14px] rounded-[6px] bg-white px-4 py-4 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between">
                <div className="flex min-w-0 items-center">
                  <span className={`mr-3 h-[10px] w-[4px] shrink-0 rounded-full ${isRed ? "bg-[#ff4d4f]" : "bg-[#00a650]"}`} />
                  <span className={`truncate text-[16px] font-semibold ${isRed ? "text-[#ff4d4f]" : "text-[#00a650]"}`}>{item.date}</span>
                </div>
                <span className={`ml-3 shrink-0 rounded-[3px] px-3 py-2 text-[15px] font-semibold ${isRed ? "bg-[#ffeef0] text-[#e60012]" : "bg-[#e9f8ef] text-[#00a650]"}`}>{item.status}</span>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div className="text-[17px] font-bold text-[#333]">三违内容</div>
                <button type="button" onClick={() => toggleExpanded(item.id)} className="text-[14px] font-semibold text-[#1677ff] active:scale-[0.98]">{expanded ? "收起" : "展开"}</button>
              </div>
              <div className={`mt-3 text-[15px] font-medium leading-[27px] text-[#777] ${expanded ? "" : "line-clamp-2"}`}>{item.content}</div>

              {expanded ? (
                <div className="mt-5 rounded-[4px] border border-[#eeeeee] px-4 pb-4 pt-3">
                  <ViolationField label="三违性质" value={item.nature} />
                  <ViolationField label="三违类别" value={item.category} />
                  <ViolationField label="三违等级" value={item.level} />
                  <ViolationField label="处罚结果" value={item.result} danger />
                  <ViolationField label="备注" value={item.remark} />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      <HomeIndicator />
    </div>
  );
}

function ViolationField({ label, value, danger = false }: { label: string; value: string; danger?: boolean }) {
  return (
    <div className="mb-3 last:mb-0">
      <div className="text-[15px] font-semibold leading-[24px] text-[#333]">{label}</div>
      <div className={`mt-2 rounded-[4px] px-3 py-3 text-[15px] font-medium ${danger ? "bg-[#fff4f4] text-[#ff4d4f]" : "bg-[#f6f6f6] text-[#333]"}`}>{value}</div>
    </div>
  );
}

function MyFavoritesScreen({ onBack, onOpenArticle }: { onBack: () => void; onOpenArticle: (article: ArticleItem) => void }) {
  const [activeTab, setActiveTab] = useState<"article" | "video" | "question">("article");
  const articleFavorites = [HOME_ARTICLES[1], HOME_ARTICLES[0], HOME_ARTICLES[4]];
  const videoFavorites = HOME_ARTICLES.filter((item) => item.type === "videoOnly" || item.type === "videoText");
  const questionFavorites = [
    { title: "煤矿顶板管理中，属于直接顶的是？", tag: "练习模式-公共安全", date: "收藏时间：2025-11-30" },
    { title: "下列属于煤矿安全生产管理重点内容的是？", tag: "模拟考模式-安全必备", date: "收藏时间：2025-11-12" },
    { title: "进入作业地点前，应先检查顶板、煤帮和支护情况。", tag: "判断题-顶板管理", date: "收藏时间：2025-10-08" },
  ];

  return (
    <div className="flex h-full flex-col bg-[#f3f3f3]">
      <TopNav title="我的收藏" onBack={onBack} />
      <div className="grid h-[54px] grid-cols-3 bg-white text-[16px] font-medium text-[#333]">
        {[
          { key: "article" as const, label: "文章" },
          { key: "video" as const, label: "视频" },
          { key: "question" as const, label: "试题" },
        ].map((tab) => (
          <button key={tab.key} type="button" onClick={() => setActiveTab(tab.key)} className="relative flex items-center justify-center active:scale-[0.99]">
            {tab.label}
            {activeTab === tab.key ? <span className="absolute bottom-0 h-[4px] w-[38px] rounded-full bg-[#f0142f]" /> : null}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-[17px] pb-8 pt-[10px]">
        {activeTab === "article" ? (
          <div className="space-y-[8px]">
            {articleFavorites.map((item, index) => (
              <button key={`${item.id}-${index}`} type="button" onClick={() => onOpenArticle(item)} className="w-full bg-white px-4 py-4 text-left active:bg-[#fafafa]">
                {index === 2 && item.cover ? <img src={item.cover} alt="" className="mb-4 h-[94px] w-full rounded-[4px] object-cover" /> : null}
                <div className="text-[17px] font-medium leading-[25px] text-[#333]">{item.title}</div>
                <div className={`${index === 2 ? "mt-4 border-t border-dashed border-[#9a1c1c] pt-3" : "mt-5"} flex items-center justify-between`}>
                  <span className="rounded-[7px] bg-[#fff1ec] px-3 py-[5px] text-[13px] text-[#5d4a43]">{index === 2 ? "警示教育-事故案例" : `${item.category}-${index === 0 ? "上级文件" : "会议精神"}`}</span>
                  <span className="text-[14px] font-medium text-[#777]">发布时间:{index === 2 ? "2024-09" : item.date}</span>
                </div>
              </button>
            ))}
          </div>
        ) : null}

        {activeTab === "video" ? (
          <div className="space-y-[10px]">
            {videoFavorites.map((item) => (
              <button key={item.id} type="button" onClick={() => onOpenArticle(item)} className="w-full overflow-hidden rounded-[6px] bg-white text-left active:bg-[#fafafa]">
                <div className="relative h-[150px]">
                  <img src={item.cover} alt="" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="absolute left-1/2 top-1/2 flex h-[46px] w-[46px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white"><PlayIcon /></div>
                  <span className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-[2px] text-[11px] text-white">{item.duration}</span>
                </div>
                <div className="px-4 py-4">
                  <div className="line-clamp-2 text-[17px] font-medium leading-[25px] text-[#333]">{item.title}</div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="rounded-[7px] bg-[#fff1ec] px-3 py-[5px] text-[13px] text-[#5d4a43]">{item.category}</span>
                    <span className="text-[14px] font-medium text-[#777]">发布时间:{item.date}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : null}

        {activeTab === "question" ? (
          <div className="space-y-[8px]">
            {questionFavorites.map((item) => (
              <div key={item.title} className="bg-white px-4 py-4">
                <div className="text-[17px] font-medium leading-[25px] text-[#333]">{item.title}</div>
                <div className="mt-5 flex items-center justify-between">
                  <span className="rounded-[7px] bg-[#fff1ec] px-3 py-[5px] text-[13px] text-[#5d4a43]">{item.tag}</span>
                  <span className="text-[14px] font-medium text-[#777]">{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
      <HomeIndicator />
    </div>
  );
}

function MySafetyDutyScreen({ onBack }: { onBack: () => void }) {
  const defaultDutyText = `1、立井信号工对本岗位的安全工作负责。
2、负责上、下信号台信号的接收和发送及工作联系。并与绞车司机常切配合工作。搞好安全提升。
3、准确无误地发送各类信号。
4、一旦发现故障，均不得使用，并立即陶调度室及有关部门汇报。
5、严格分清提升种类(提人、提物、提大件)不得混淆。6、接班后,认真对所管辖范围内的信号，安全设施进行全面检查，并实验次，发现问题立即处理。无问题后方试开工。
7、信号工必须按照信号发送顺序进行操作，并做到准确清晰，若没有听清接收的信号，可用电话联系好后重新。
8、信号工在信号不情,乘搓人超限和不符合入罐规定的车辆(盘)及有碍安全运行的情况时，有权。`;
  const [dutyText, setDutyText] = useState(defaultDutyText);
  const [draftText, setDraftText] = useState(defaultDutyText);
  const [editing, setEditing] = useState(false);

  const handleStartEdit = () => {
    setDraftText(dutyText);
    setEditing(true);
  };

  const handleSave = () => {
    setDutyText(draftText.trim() || dutyText);
    setEditing(false);
  };

  const handleCancel = () => {
    setDraftText(dutyText);
    setEditing(false);
  };

  return (
    <div className="flex h-full flex-col bg-[#f3f3f3]">
      <TopNav title="我的岗位责任制" onBack={editing ? handleCancel : onBack} />
      <div className="flex-1 overflow-y-auto px-[18px] pb-8 pt-[18px]">
        {editing ? (
          <textarea
            value={draftText}
            onChange={(event) => setDraftText(event.target.value)}
            className="min-h-[388px] w-full resize-none rounded-[6px] bg-white px-5 py-5 text-[15px] font-medium leading-[30px] text-[#333] outline-none shadow-[0_1px_4px_rgba(0,0,0,0.03)]"
            placeholder="请输入岗位责任制内容"
          />
        ) : (
          <div className="whitespace-pre-wrap rounded-[6px] bg-white px-5 py-5 text-[15px] font-medium leading-[30px] text-[#333] shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
            {dutyText}
          </div>
        )}

        {editing ? (
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={handleCancel} className="h-[48px] flex-1 rounded-[6px] bg-white text-[15px] font-semibold text-[#666] active:scale-[0.99]">
              取消
            </button>
            <button type="button" onClick={handleSave} className="h-[48px] flex-1 rounded-[6px] bg-[#d83d10] text-[15px] font-semibold text-white active:scale-[0.99]">
              保存
            </button>
          </div>
        ) : (
          <button type="button" onClick={handleStartEdit} className="mt-4 h-[48px] w-full rounded-[6px] bg-white text-[15px] font-semibold tracking-[8px] text-[#e73817] active:scale-[0.99]">
            编 辑
          </button>
        )}
      </div>
      <HomeIndicator />
    </div>
  );
}

function MyCertificatesScreen({ onBack, onAdd, onUpdate }: { onBack: () => void; onAdd: () => void; onUpdate: () => void }) {
  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <TopNav title="我的证书" onBack={onBack} />

      <div className="flex-1 overflow-y-auto px-[16px] pb-[150px] pt-[20px]">
        <div className="rounded-[10px] bg-white px-[16px] pb-[26px] pt-[16px] shadow-sm">
          <div className="rounded-[6px] bg-[#f7fbff] p-[12px]">
            <CertificateMock />
          </div>

          <div className="mt-[24px]">
            <div className="flex items-center py-[10px] border-b border-[#f0f0f0]">
              <div className="w-[110px] text-[14px] text-[#888]">证书名称</div>
              <div className="flex-1 text-[15px] font-medium text-[#333] leading-[22px]">中级注册安全工程师</div>
            </div>

            <div className="flex items-center py-[12px]">
              <div className="w-[110px] text-[14px] text-[#888]">证书到期时间</div>
              <div className="flex flex-1 items-center gap-2">
                <span className="text-[15px] text-[#333]">2025-11-16</span>
                <span className="rounded-full bg-[#ffeaea] px-[10px] py-[3px] text-[12px] text-[#ff4b4b]">5天后过期</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[78px] left-0 right-0 px-[16px]">
        <button type="button" onClick={onUpdate} className="h-[40px] w-full rounded-[6px] bg-white text-[14px] text-[#d71912] border border-[#eee] active:scale-[0.99]">
          更新证书
        </button>
      </div>

      <div className="absolute bottom-[30px] left-0 right-0 px-[16px]">
        <button type="button" onClick={onAdd} className="h-[44px] w-full rounded-[6px] bg-[#c73a1e] text-[15px] font-medium text-white active:scale-[0.99]">
          + 添加新证书
        </button>
      </div>

      <HomeIndicator />
    </div>
  );
}

function CertificateFormScreen({ mode, onBack }: { mode: "add" | "update"; onBack: () => void }) {
  const isUpdate = mode === "update";
  const [certName, setCertName] = useState(isUpdate ? "中级注册安全工程师" : "");
  const [expireDate, setExpireDate] = useState(isUpdate ? "2025-11-16" : "");
  const [hasImage, setHasImage] = useState(isUpdate);

  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <TopNav title={isUpdate ? "更新证书" : "添加证书"} onBack={onBack} />

      <div className="flex-1 overflow-y-auto pb-[116px]">
        <CertificateInputRow label="证书名称" required>
          <input
            value={certName}
            onChange={(event) => setCertName(event.target.value)}
            disabled={isUpdate}
            placeholder="请输入"
            className={`h-[30px] w-[216px] border border-[#e8e8e8] px-3 text-right text-[14px] outline-none placeholder:text-[#999] ${isUpdate ? "bg-[#eeeeee] text-[#555]" : "bg-white text-[#333]"}`}
          />
        </CertificateInputRow>

        <CertificateInputRow label="证书到期时间" required>
          <input
            value={expireDate}
            onChange={(event) => setExpireDate(event.target.value)}
            placeholder="请选择日期"
            className="h-[30px] w-[216px] border border-[#e8e8e8] bg-white px-3 text-right text-[14px] text-[#555] outline-none placeholder:text-[#999]"
          />
        </CertificateInputRow>

        <div className="border-b border-[#eeeeee] bg-white px-4 pb-5 pt-5">
          <div className="mb-5 text-[16px] font-medium text-[#333]"><span className="text-[#e60012]">*</span>电子证书</div>
          {isUpdate || hasImage ? (
            <div className="relative ml-2 h-[92px] w-[138px]">
              <CertificateThumb />
              <button type="button" onClick={() => setHasImage(false)} className="absolute -right-2 -top-2 flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#777] text-[12px] leading-none text-white">×</button>
            </div>
          ) : (
            <div className="flex items-end gap-3 pl-2">
              <button type="button" onClick={() => setHasImage(true)} className="flex h-[92px] w-[92px] flex-col items-center justify-center rounded-[2px] bg-[#f0f2f5]">
                <span className="flex h-[72px] w-[72px] items-center justify-center border border-dashed border-[#ff9c9c] text-[26px] font-light text-[#ff4b4b]">+</span>
                <span className="-mt-[22px] text-[11px] text-[#ff4b4b]">上传图片</span>
              </button>
              <div className="flex h-[92px] w-[92px] flex-col items-center justify-center rounded-[2px] bg-[#f0f2f5] px-2">
                <CertificateThumb />
                <div className="mt-2 text-[11px] text-[#999]">示意图</div>
              </div>
              <div className="pb-1 text-[11px] leading-5 text-[#999]">
                <div>·支持JPG/PNG/JPEG格式的图片</div>
                <div>·大小不超过5M</div>
                <div>·请上传最新证书照片，原件照片/扫描件</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-[30px] left-0 right-0 px-4">
        <button type="button" onClick={onBack} className="h-[44px] w-full rounded-[6px] bg-[#d93616] text-[17px] font-semibold tracking-[10px] text-white active:scale-[0.99]">保 存</button>
      </div>
      <HomeIndicator />
    </div>
  );
}

function CertificateInputRow({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <div className="flex h-[46px] items-center justify-between border-b border-[#eeeeee] bg-white pl-4 pr-3">
      <div className="text-[16px] font-medium text-[#333]">{required ? <span className="text-[#e60012]">*</span> : null}{label}</div>
      {children}
    </div>
  );
}

function CertificateThumb() {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-[2px] bg-[#f8fbff] p-1">
      <div className="scale-[0.38]"><CertificateMock /></div>
    </div>
  );
}

function CertificateMock() {
  return (
    <div className="relative mx-auto h-[238px] w-full overflow-hidden rounded-[4px] border-[6px] border-[#f2d7d7] bg-[#fdfdf8] p-4 shadow-inner">
      <div className="absolute inset-2 rounded-[4px] border border-[#f6c7c7]" />
      <div className="relative z-10 flex h-full">
        <div className="flex-1 pt-8 text-center">
          <div className="text-[16px] font-bold text-[#222]">中级注册安全工程师</div>
          <div className="mt-1 text-[8px] font-medium text-[#333]">Intermediate Certified Safety Engineer</div>
          <div className="mx-auto mt-6 w-[150px] text-left text-[8px] leading-[17px] text-[#333]">
            本证书由中华人民共和国人力资源和社会保障部、应急管理部批准颁发，表明持证人通过国家统一组织的考试，取得中级注册安全工程师职业资格。
          </div>
          <div className="absolute bottom-8 left-[54px] h-[58px] w-[82px] rotate-[-12deg] rounded-full border-2 border-[#b95fa5] text-[9px] leading-[18px] text-[#b95fa5]">人事考试中心<br />提供查询结果</div>
        </div>
        <div className="w-[150px] pt-6 text-[8px] text-[#333]">
          <div className="ml-auto h-[58px] w-[48px] bg-[#d8e7ef] p-1"><div className="h-full w-full rounded-sm bg-[#f2c7ae]" /></div>
          <div className="mt-8 space-y-2">
            {["姓　　名：王伟", "证件号码：210811199203071013", "性　　别：男", "出生年月：1992年03月", "专　　业：建筑施工安全", "批准日期：2019年11月17日", "管 理 号：201911046120000595"].map((line) => (
              <div key={line} className="border-b border-[#ddd] pb-[2px]">{line}</div>
            ))}
          </div>
          <div className="absolute bottom-7 right-8 h-[34px] w-[34px] bg-[repeating-linear-gradient(90deg,#111_0,#111_2px,#fff_2px,#fff_4px)] opacity-80" />
        </div>
      </div>
    </div>
  );
}

function MyStudyScreen({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<MyStudyTabKey>("exam");
  const tabs: Array<{ key: MyStudyTabKey; title: string; icon: ReactNode }> = [
    { key: "exam", title: "我的模拟考", icon: <StudyExamIcon /> },
    { key: "practice", title: "我的练习", icon: <StudyPracticeIcon /> },
    { key: "wrong", title: "考试错题集", icon: <StudyWrongIcon /> },
  ];

  const examRecords = [
    { title: "2025年度第三季度执法检查-安全必备知识抽查", duration: "01小时01分钟", time: "2023.04.18 18:32", score: 98, pass: true },
    { title: "2025年度第三季度执法检查-安全必备知识抽查", duration: "34分钟", time: "2023.04.16 18:32", score: 48, pass: false },
  ];
  const practiceRecords = [
    { title: "公共安全知识基础练习", duration: "已练习25/50题", time: "2023.04.18 18:32", pass: true },
    { title: "公共安全知识巩固练习", duration: "已练习18/150题", time: "2023.04.16 18:32", pass: true },
  ];
  const wrongRecords = [
    { title: "顶板管理错题集", duration: "错题8道", time: "2023.04.18 18:32", score: 8, pass: false },
    { title: "安全必备知识错题集", duration: "错题12道", time: "2023.04.16 18:32", score: 12, pass: false },
  ];

  const list = activeTab === "exam" ? examRecords : activeTab === "practice" ? practiceRecords : wrongRecords;

  return (
    <div className="flex h-full flex-col bg-[#f5f6f7]">
      <TopNav title="我的学习" onBack={onBack} />

      {/* 顶部tab区 */}
      <div className="bg-white px-4 pt-3 pb-1">
        <div className="grid grid-cols-3">
          {tabs.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className="relative flex flex-col items-center pb-4 active:scale-[0.98]"
              >
                <div
                  className={`flex h-[44px] w-[44px] items-center justify-center rounded-full ${active ? "bg-[#eef3ff] text-[#1677ff]" : "bg-[#f4f4f4] text-[#666]"}`}
                >
                  {tab.icon}
                </div>
                <div className={`mt-2 text-[14px] ${active ? "text-[#1677ff] font-medium" : "text-[#333]"}`}>
                  {tab.title}
                </div>
                {active && (
                  <span className="absolute bottom-[-1px] h-[2px] w-[28px] rounded-full bg-[#1677ff]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 列表区 */}
      <div className="flex-1 overflow-y-auto px-3 pt-3 pb-6">
        {list.map((item, index) => {
          const isWrongTab = activeTab === "wrong";
          return (
            <div
              key={`${item.title}-${index}`}
              className="mb-3 rounded-[10px] bg-white px-4 py-3 shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
            >
              <div className="flex">
                <div className={`flex-1 min-w-0 ${activeTab === "practice" ? "pr-0" : "pr-3"}`}>
                  <div className="text-[15px] font-medium leading-[22px] text-[#222] line-clamp-2">
                    {item.title}
                  </div>

                  <div className="mt-3 text-[12px] text-[#1677ff]">
                    {activeTab === "exam"
                      ? "考试用时："
                      : activeTab === "practice"
                      ? "练习进度："
                      : "错题数量："}
                    <span className="ml-1">{item.duration}</span>
                  </div>

                  <div className="mt-1 text-[12px] text-[#999]">
                    {activeTab === "exam" ? "考试时间：" : "最近学习："}
                    <span className="ml-1">{item.time}</span>
                  </div>
                </div>

                {activeTab !== "practice" ? (
                  <div className="w-[64px] text-right">
                    <div
                      className={`text-[28px] font-semibold leading-none ${
                        item.pass ? "text-[#16a085]" : "text-[#ff4d4f]"
                      }`}
                    >
                      {"score" in item ? item.score : ""}
                      <span className="ml-1 text-[12px] font-normal">
                        {isWrongTab ? "道" : "分"}
                      </span>
                    </div>

                    {!item.pass && !isWrongTab && (
                      <div className="mt-2 inline-block rounded px-1.5 py-[2px] text-[11px] text-[#ff4d4f] border border-[#ff4d4f]">
                        不及格
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <HomeIndicator />
    </div>
  );
}

function PointsCenterScreen({ onBack, onOpenMyPoints, onOpenRedemptionRecord, onOpenPointsMall }: { onBack: () => void; onOpenMyPoints: () => void; onOpenRedemptionRecord: () => void; onOpenPointsMall: () => void }) {
  const [exchangeConfirmOpen, setExchangeConfirmOpen] = useState(false);
  const [exchangeSuccessOpen, setExchangeSuccessOpen] = useState(false);
  const [selectedGood, setSelectedGood] = useState<{ title: string; stock: number; points: number; canExchange: boolean; img: string } | null>(null);
  const signDays = ["已完成", "第2天", "第3天", "第4天", "第5天", "第6天", "第7天"];
  const tasks = [
    { title: "参与1次互动", desc: "点赞评论分享", reward: "+100", progress: "1/1", done: true },
    { title: "观看3个视频", desc: "观看浏览在线视频", reward: "+500", progress: "1/3", done: false },
    { title: "阅读3篇文章", desc: "浏览阅读在线资讯文章", reward: "+500", progress: "0/3", done: false },
    { title: "在线练习10道题", desc: "参与练习模式并完成10道题作答", reward: "+500", progress: "0/10", done: false },
    { title: "完成在线考试", desc: "参与并完成在线考试", reward: "+1000", progress: "", done: false },
    { title: "阅读5分钟在线书籍", desc: "查看阅读书架内在线书籍", reward: "+1000", progress: "", done: false },
  ];
  const goods = [
    { title: "数据线-typec", stock: 75, points: 25, canExchange: true, img: "🔌" },
    { title: "面粉-30kg", stock: 35, points: 500, canExchange: true, img: "🌾" },
    { title: "加油卡-100元", stock: 15, points: 5000, canExchange: false, img: "⛽" },
    { title: "手套", stock: 715, points: 15, canExchange: true, img: "🧤" },
  ];

  return (
    <div className="flex h-full flex-col bg-[#ffdfb1]">
      <div className="relative z-0 overflow-visible bg-[linear-gradient(180deg,#ff7f32_0%,#ff8e3f_100%)] px-4 pb-[46px] pt-[26px] text-white">
        <HeaderStatus />
        <div className="relative mt-[20px] flex items-center justify-center">
          <button type="button" onClick={onBack} className="absolute left-0 flex h-[34px] w-[34px] items-center justify-center text-white"><BackIcon /></button>
          <div className="text-[20px] font-bold tracking-[0.5px]">积分中心</div>
          <div className="absolute right-0 flex h-[30px] items-center rounded-full bg-white/25 px-3 text-[12px]"><span>•••</span><span className="mx-2 h-[14px] w-px bg-white/40" /><span>◎</span></div>
        </div>
        <div className="relative z-10 mt-8">
          <button type="button" onClick={onOpenMyPoints} className="flex items-center gap-2 text-[15px] font-semibold active:scale-[0.99]">我的积分 <ChevronRightWhiteIcon /></button>
          <div className="mt-2 flex items-center gap-3">
            <div className="text-[40px] font-light leading-none">820</div>
            <button type="button" onClick={onOpenRedemptionRecord} className="flex h-[32px] items-center rounded-full bg-white px-4 text-[13px] font-semibold text-[#ff7d22] active:scale-[0.98]">兑换记录 ▶</button>
          </div>
        </div>
        <div className="pointer-events-none absolute right-4 top-[110px] h-[104px] w-[132px] opacity-95">
          <div className="absolute right-0 top-5 h-[78px] w-[78px] rounded-full bg-[linear-gradient(135deg,#ffd954_0%,#ffb300_100%)] shadow-[inset_-8px_-10px_0_rgba(255,151,0,0.22)]" />
          <div className="absolute right-6 top-1 h-[78px] w-[78px] rounded-full bg-[linear-gradient(135deg,#ffe16a_0%,#ffc21d_100%)] shadow-[inset_-8px_-10px_0_rgba(255,151,0,0.2),0_8px_16px_rgba(227,126,0,0.16)]" />
          <div className="absolute right-[50px] top-[18px] h-[78px] w-[78px] rounded-full bg-[linear-gradient(135deg,#fff07a_0%,#ffc928_100%)] shadow-[inset_-8px_-10px_0_rgba(255,151,0,0.2),0_8px_16px_rgba(227,126,0,0.18)]" />
          <div className="absolute right-[73px] top-[36px] text-[40px] font-black leading-none text-[#ff9820]">¥</div>
          <div className="absolute right-[82px] top-[24px] h-[8px] w-[36px] rounded-full bg-[#ffb22b]/60 rotate-[18deg]" />
          <div className="absolute right-[28px] top-[78px] h-[7px] w-[42px] rounded-full bg-[#f3a113]/50" />
          <div className="absolute right-[110px] top-[4px] text-[24px] font-light text-[#ffd06c]">¥</div>
          <div className="absolute right-0 top-[28px] text-[18px] font-light text-[#ffe08a]">¥</div>
        </div>
      </div>

      <div className="relative z-10 flex-1 overflow-y-auto px-3 pb-8 pt-3">
        <section className="rounded-[12px] bg-white px-4 py-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <h2 className="text-[18px] font-bold text-[#333]">签到赚积分</h2>
          <div className="mt-5 flex justify-between">
            {signDays.map((day, index) => (
              <div key={day} className="flex flex-col items-center">
                <div className={`flex h-[38px] w-[38px] items-center justify-center rounded-[10px] text-[12px] font-bold ${index === 0 ? "bg-[#e2e2e2] text-white" : "bg-[#fff3d8] text-[#ff9a00]"}`}>
                  <span className={`flex h-[28px] w-[28px] items-center justify-center rounded-full ${index === 0 ? "bg-[#9b9b9b]" : "bg-[#ffc52b]"}`}>+{index === 6 ? 50 : 30}</span>
                </div>
                <div className="mt-2 text-[11px] text-[#666]">{day}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4 rounded-[12px] bg-white px-4 py-4">
          <h2 className="text-[18px] font-bold text-[#333]">做任务赚积分</h2>
          <div className="mt-4 space-y-3">
            {tasks.map((task) => (
              <div key={task.title} className="flex min-h-[68px] items-center rounded-[12px] bg-[#f7f7f7] px-4 py-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center text-[15px] font-semibold text-[#333]"><span>{task.title}</span><span className="ml-2 text-[13px] font-medium text-[#ff6b2a]">{task.reward} 🪙</span></div>
                  <div className="mt-1 text-[13px] text-[#888]">{task.desc}</div>
                </div>
                <div className="ml-3 flex flex-col items-end gap-2">
                  {task.progress ? <div className="text-[12px] text-[#333]">{task.progress}</div> : null}
                  <button type="button" className={`h-[32px] rounded-full px-4 text-[13px] font-semibold ${task.done ? "bg-[#e6e6e6] text-white" : "bg-[#c83a21] text-white"}`}>{task.done ? "已完成" : "去完成"}</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4 rounded-[12px] bg-white px-4 py-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[18px] font-bold text-[#333]">积分商城</h2>
            <div className="flex h-[32px] flex-1 items-center rounded-[16px] bg-[#f5f5f5] px-3 text-[#999]">
              <SearchIcon />
              <span className="ml-2 text-[12px]">请输入商品名称</span>
            </div>
          </div>

          <div className="space-y-3">
            {goods.map((item) => (
              <div key={item.title} className="flex items-center rounded-[10px] bg-[#fafafa] px-3 py-3">
                <div className="mr-3 flex h-[72px] w-[72px] items-center justify-center bg-white text-[32px]">
                  {item.img}
                </div>
                <div className="flex-1">
                  <div className="text-[14px] font-medium text-[#333]">{item.title}</div>
                  <div className="mt-1 text-[12px] text-[#999]">库存 {item.stock}</div>
                  <div className="mt-2 text-[14px] font-bold text-[#ff5a3c]">{item.points} 积分</div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!item.canExchange) return;
                    setSelectedGood(item);
                    setExchangeConfirmOpen(true);
                  }}
                  className={`ml-3 rounded-full px-3 py-1 text-[12px] ${item.canExchange ? "bg-[#ff5a3c] text-white active:scale-[0.98]" : "bg-[#e0e0e0] text-[#999]"}`}
                >
                  {item.canExchange ? "兑换" : "积分不足"}
                </button>
              </div>
            ))}
          </div>

          <button type="button" onClick={onOpenPointsMall} className="mt-3 w-full text-center text-[12px] text-[#ef6a5e] active:scale-[0.99]">
            查看更多 &gt;&gt;
          </button>
        </section>
      </div>

      {exchangeConfirmOpen && selectedGood ? (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 px-9">
          <div className="relative w-full rounded-[4px] bg-white px-7 pb-8 pt-8">
            <button type="button" onClick={() => setExchangeConfirmOpen(false)} className="absolute right-4 top-4 text-[14px] font-semibold text-[#777]">关闭</button>
            <div className="text-center text-[20px] font-bold text-[#333]">兑换确认</div>
            <div className="mt-7 text-center text-[16px] font-semibold leading-[34px] text-[#333]">
              兑换后不可退换，确认消耗 <span className="text-[20px] font-bold text-[#ff9700]">{selectedGood.points}</span> 积分兑换【{selectedGood.title}】商品？
            </div>
            <button
              type="button"
              onClick={() => {
                setExchangeConfirmOpen(false);
                setExchangeSuccessOpen(true);
              }}
              className="mt-16 h-[48px] w-full rounded-full bg-[linear-gradient(90deg,#bd4329_0%,#e23614_100%)] text-[17px] font-bold text-white active:scale-[0.98]"
            >
              确认兑换
            </button>
          </div>
        </div>
      ) : null}

      {exchangeSuccessOpen ? (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/90 px-9">
          <div className="relative w-full rounded-[4px] bg-white px-6 pb-8 pt-[86px]">
            <div className="absolute left-1/2 top-[-16px] h-[76px] w-[240px] -translate-x-1/2">
              <div className="absolute left-[26px] top-[22px] h-[42px] w-[70px] -skew-y-[18deg] bg-[#d41100]" />
              <div className="absolute right-[26px] top-[22px] h-[42px] w-[70px] skew-y-[18deg] bg-[#d41100]" />
              <div className="absolute left-1/2 top-0 flex h-[56px] w-[170px] -translate-x-1/2 items-center justify-center rounded-b-[10px] rounded-t-[8px] bg-[linear-gradient(180deg,#ff6b20_0%,#d80f00_100%)] text-[20px] font-bold tracking-[6px] text-white shadow-[0_4px_10px_rgba(176,32,0,0.35)]">
                兑换成功
              </div>
            </div>
            <div className="text-center text-[16px] font-medium leading-[34px] text-[#333]">
              商品兑换成功，可前往 <span className="text-[#ff9500]">【个人中心】-【积分中心】-【兑换记录】</span> 查看
            </div>
            <button
              type="button"
              onClick={() => setExchangeSuccessOpen(false)}
              className="mt-20 h-[48px] w-full rounded-full bg-[linear-gradient(90deg,#ffd057_0%,#fff2a6_100%)] text-[17px] font-bold text-[#ff4d55] shadow-[0_4px_0_#d59a20] active:scale-[0.98]"
            >
              我已知晓
            </button>
          </div>
        </div>
      ) : null}

      <HomeIndicator />
    </div>
  );
}

function PointsMallScreen({ onBack }: { onBack: () => void }) {
  const [exchangeConfirmOpen, setExchangeConfirmOpen] = useState(false);
  const [exchangeSuccessOpen, setExchangeSuccessOpen] = useState(false);
  const [selectedGood, setSelectedGood] = useState<{ title: string; stock: number; points: number; canExchange: boolean; img: string } | null>(null);
  const goods = [
    { title: "数据线-typec", stock: 75, points: 25, canExchange: true, img: "🔌" },
    { title: "面粉-30kg", stock: 35, points: 500, canExchange: true, img: "🌾" },
    { title: "加油卡-100元", stock: 75, points: 5000, canExchange: false, img: "⛽" },
    { title: "数据线-typec", stock: 75, points: 25, canExchange: true, img: "🔌" },
    { title: "面粉-30kg", stock: 35, points: 500, canExchange: true, img: "🌾" },
  ];

  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <TopNav title="积分商城" onBack={onBack} />

      <div className="px-4 pt-3">
        <div className="flex h-[34px] items-center rounded-[6px] bg-[#f2f3f5] px-3 text-[#111]">
          <SearchIcon />
          <input className="ml-2 flex-1 bg-transparent text-[13px] outline-none placeholder:text-[#bfc4cc]" placeholder="请输入商品名称搜索" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-6 pt-4">
        <div className="grid grid-cols-2 gap-x-3 gap-y-3">
          {goods.map((item, index) => (
            <div key={`${item.title}-${index}`} className="rounded-[6px] bg-white px-2.5 pb-3 pt-3">
              <div className="flex h-[96px] items-center justify-center rounded-[4px] bg-[#fafafa] text-[42px]">
                {item.img}
              </div>

              <div className="mt-2 line-clamp-1 text-[14px] font-semibold leading-[20px] text-[#333]">
                {item.title}
              </div>

              <div className="mt-2 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <div className="whitespace-nowrap text-[13px] text-[#333]">
                    <span className="text-[16px] font-bold text-[#ff9700]">{item.points}</span> 积分
                  </div>
                  <div className="mt-1 text-[12px] text-[#999]">库存 {item.stock}</div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (!item.canExchange) return;
                    setSelectedGood(item);
                    setExchangeConfirmOpen(true);
                  }}
                  className={`h-[30px] min-w-[56px] shrink-0 rounded-full px-3 text-[13px] font-medium ${item.canExchange ? "bg-[#c83a21] text-white active:scale-[0.98]" : "bg-[#d8d8d8] text-white"}`}
                >
                  兑换
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {exchangeConfirmOpen && selectedGood ? (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 px-9">
          <div className="relative w-full rounded-[4px] bg-white px-7 pb-8 pt-8">
            <button type="button" onClick={() => setExchangeConfirmOpen(false)} className="absolute right-4 top-4 text-[14px] font-semibold text-[#777]">关闭</button>
            <div className="text-center text-[20px] font-bold text-[#333]">兑换确认</div>
            <div className="mt-7 text-center text-[16px] font-semibold leading-[34px] text-[#333]">
              兑换后不可退换，确认消耗 <span className="text-[20px] font-bold text-[#ff9700]">{selectedGood.points}</span> 积分兑换【{selectedGood.title}】商品？
            </div>
            <button
              type="button"
              onClick={() => {
                setExchangeConfirmOpen(false);
                setExchangeSuccessOpen(true);
              }}
              className="mt-16 h-[48px] w-full rounded-full bg-[linear-gradient(90deg,#bd4329_0%,#e23614_100%)] text-[17px] font-bold text-white active:scale-[0.98]"
            >
              确认兑换
            </button>
          </div>
        </div>
      ) : null}

      {exchangeSuccessOpen ? (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/90 px-9">
          <div className="relative w-full rounded-[4px] bg-white px-6 pb-8 pt-[86px]">
            <div className="absolute left-1/2 top-[-16px] h-[76px] w-[240px] -translate-x-1/2">
              <div className="absolute left-[26px] top-[22px] h-[42px] w-[70px] -skew-y-[18deg] bg-[#d41100]" />
              <div className="absolute right-[26px] top-[22px] h-[42px] w-[70px] skew-y-[18deg] bg-[#d41100]" />
              <div className="absolute left-1/2 top-0 flex h-[56px] w-[170px] -translate-x-1/2 items-center justify-center rounded-b-[10px] rounded-t-[8px] bg-[linear-gradient(180deg,#ff6b20_0%,#d80f00_100%)] text-[20px] font-bold tracking-[6px] text-white shadow-[0_4px_10px_rgba(176,32,0,0.35)]">
                兑换成功
              </div>
            </div>
            <div className="text-center text-[16px] font-medium leading-[34px] text-[#333]">
              商品兑换成功，可前往 <span className="text-[#ff9500]">【个人中心】-【积分中心】-【兑换记录】</span> 查看
            </div>
            <button
              type="button"
              onClick={() => setExchangeSuccessOpen(false)}
              className="mt-20 h-[48px] w-full rounded-full bg-[linear-gradient(90deg,#ffd057_0%,#fff2a6_100%)] text-[17px] font-bold text-[#ff4d55] shadow-[0_4px_0_#d59a20] active:scale-[0.98]"
            >
              我已知晓
            </button>
          </div>
        </div>
      ) : null}

      <HomeIndicator />
    </div>
  );
}

function RedemptionRecordScreen({ onBack }: { onBack: () => void }) {
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);
  const records = [
    { title: "数据线-typec", img: "🔌", exchangeTime: "2025-12-08 19:21", receiveTime: "", points: 25, status: "未领取", statusColor: "text-[#e60012]", code: true },
    { title: "面粉-30kg", img: "🌾", exchangeTime: "2025-11-08 19:21", receiveTime: "2025-11-18 10:21", points: 350, status: "已领取", statusColor: "text-[#00a63c]", code: false },
  ];

  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <TopNav title="兑换记录" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pb-8 pt-3">
        {records.map((item) => (
          <div key={item.title} className="mb-3 flex min-h-[124px] bg-white px-3 py-3">
            <div className="mr-3 flex h-[98px] w-[88px] shrink-0 items-center justify-center bg-[#f6f6f6] text-[40px]">
              {item.img}
            </div>

            <div className="flex min-w-0 flex-1 flex-col py-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1 truncate text-[17px] font-bold leading-[24px] text-[#333]">{item.title}</div>
                <div className={`shrink-0 whitespace-nowrap text-[15px] font-semibold leading-[24px] ${item.statusColor}`}>{item.status}</div>
              </div>

              <div className="mt-3 space-y-2 text-[12px] font-medium leading-none text-[#999]">
                <div className="flex min-w-0 items-center whitespace-nowrap">
                  <span className="shrink-0">兑换时间：</span>
                  <span className="min-w-0 flex-1 truncate">{item.exchangeTime}</span>
                </div>
                {item.receiveTime ? (
                  <div className="flex min-w-0 items-center whitespace-nowrap">
                    <span className="shrink-0">领取时间：</span>
                    <span className="min-w-0 flex-1 truncate">{item.receiveTime}</span>
                  </div>
                ) : null}
              </div>

              <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                <div className="whitespace-nowrap text-[13px] font-medium text-[#333]"><span className="text-[16px] font-bold text-[#ff9700]">消耗 {item.points}</span> 积分</div>
                {item.code ? <button type="button" onClick={() => setVerifyOpen(true)} className="h-[32px] shrink-0 whitespace-nowrap rounded-full bg-[#ffecee] px-3 text-[13px] font-semibold text-[#ff4b55] active:scale-[0.98]">查看兑换码</button> : null}
              </div>
            </div>
          </div>
        ))}
      </div>
      {verifyOpen ? (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/25 px-10">
          <div className="w-full rounded-[12px] bg-white px-5 pb-6 pt-5 shadow-[0_8px_30px_rgba(0,0,0,0.18)]">
            <div className="mb-4 flex items-center justify-between">
              <div className="text-[20px] font-semibold text-[#333]">请完成安全验证</div>
              <button type="button" onClick={() => setVerifyOpen(false)} className="text-[24px] leading-none text-[#999]">×</button>
            </div>
            <div className="relative h-[154px] overflow-hidden bg-[#123]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#16b8c8_0%,#092e38_38%,#111827_100%)]" />
              <div className="absolute inset-x-0 bottom-0 h-[74px] bg-[linear-gradient(90deg,#0a2e36_0%,#0e4b55_46%,#081f28_100%)]" />
              <div className="absolute left-[42px] top-[54px] h-[44px] w-[36px] rounded-b-[4px] bg-white/75 shadow-[0_8px_18px_rgba(0,0,0,0.25)]" />
              <div className="absolute left-[54px] top-[48px] h-[13px] w-[13px] rounded-full bg-[#123]" />
              <div className="absolute left-[214px] top-[54px] h-[44px] w-[36px] border-2 border-white/45 bg-black/15" />
              <div className="absolute left-[225px] top-[48px] h-[14px] w-[14px] rounded-full bg-[#123]" />
              <button type="button" className="absolute right-3 top-3 text-[28px] font-semibold leading-none text-white">↻</button>
            </div>
            <button
              type="button"
              onClick={() => { setVerifyOpen(false); setCodeOpen(true); }}
              className="mt-5 flex h-[44px] w-full items-center border border-[#e5e5e5] bg-[#fafafa] text-left active:scale-[0.99]"
            >
              <span className="flex h-full w-[64px] items-center justify-center bg-[#2f86ff] text-[28px] text-white">→</span>
              <span className="ml-4 text-[16px] font-medium text-[#555]">向右拖动滑块填充拼图</span>
            </button>
            <div className="mt-5 text-center text-[13px] font-medium text-[#aaa]">为确认是真人操作，请完成验证</div>
          </div>
        </div>
      ) : null}
      {codeOpen ? (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/25 px-10">
          <div className="w-full rounded-[12px] bg-white px-7 pb-12 pt-6 shadow-[0_8px_30px_rgba(0,0,0,0.18)]">
            <div className="mb-12 flex items-center justify-between">
              <div className="text-[22px] font-semibold text-[#333]">兑换码</div>
              <button type="button" onClick={() => setCodeOpen(false)} className="text-[24px] leading-none text-[#999]">×</button>
            </div>
            <div className="text-center text-[28px] font-semibold tracking-[4px] text-[#b84028] break-all">2318281283U</div>
            <div className="mx-auto mt-10 flex h-[56px] w-[252px] items-end justify-center gap-[2px] overflow-hidden">
              {Array.from({ length: 70 }).map((_, index) => (
                <span key={index} className="block bg-black" style={{ width: index % 5 === 0 ? 3 : index % 3 === 0 ? 2 : 1, height: 56 }} />
              ))}
            </div>
          </div>
        </div>
      ) : null}
      <HomeIndicator />
    </div>
  );
}

function MyPointsScreen({ onBack, onOpenRules }: { onBack: () => void; onOpenRules: () => void }) {
  const records = [
    { title: "每日打卡", time: "2026-04-08 18:23", points: "+10" },
    { title: "完成《挖掘工学“顶板管理”》测试考试", time: "2026-04-08 18:23", points: "+200" },
    { title: "完成《挖掘工学“顶板管理”》第二节课程学习", time: "2026-04-08 18:23", points: "+5" },
    { title: "完成《挖掘工学“顶板管理”》第三节课程学习", time: "2026-04-08 18:23", points: "+15" },
  ];

  return (
    <div className="flex h-full flex-col bg-[#f3f3f3]">
      <div className="bg-[linear-gradient(180deg,#c03a18_0%,#d83d10_100%)] px-4 pb-[30px] pt-[26px] text-white">
        <HeaderStatus />
        <div className="relative mt-[22px] flex items-center justify-center">
          <button type="button" onClick={onBack} className="absolute left-0 flex h-[34px] w-[34px] items-center justify-center text-white"><BackIcon /></button>
          <div className="text-[21px] font-bold tracking-[0.5px]">我的积分</div>
          <div className="absolute right-0 flex h-[30px] items-center rounded-full bg-white/25 px-3 text-[12px]"><span>•••</span><span className="mx-2 h-[14px] w-px bg-white/40" /><span>◎</span></div>
        </div>

        <div className="mt-8 flex flex-col items-center">
          <div className="flex h-[82px] w-[82px] items-center justify-center rounded-full bg-white">
            <div className="relative flex h-[54px] w-[62px] items-center justify-center rounded-[10px] bg-[#ffc400] text-white shadow-[inset_-4px_-5px_0_rgba(255,145,0,0.22)]">
              <span className="absolute top-[16px] h-[22px] w-[34px] rotate-45 border-b-[7px] border-r-[7px] border-white" />
            </div>
          </div>
          <button type="button" onClick={onOpenRules} className="mt-4 flex items-center text-[15px] font-semibold text-white active:scale-[0.99]">积分规则 &gt;</button>
        </div>

        <div className="mt-7 grid grid-cols-3 text-center">
          <div>
            <div className="text-[26px] font-bold text-[#fff4b8]">382</div>
            <div className="mt-1 text-[14px] font-semibold">当前剩余积分</div>
          </div>
          <div className="border-x border-white/70">
            <div className="text-[26px] font-bold text-[#fff4b8]">580</div>
            <div className="mt-1 text-[14px] font-semibold">已使用积分</div>
          </div>
          <div>
            <div className="text-[26px] font-bold text-[#fff4b8]">962</div>
            <div className="mt-1 text-[14px] font-semibold">累计获得积分</div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-8">
        {records.map((item) => (
          <div key={item.title} className="mb-3 flex min-h-[64px] items-center rounded-[6px] bg-white px-4 py-3 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
            <div className="min-w-0 flex-1">
              <div className="line-clamp-1 text-[16px] font-semibold leading-[22px] text-[#333]">{item.title}</div>
              <div className="mt-2 text-[14px] leading-none text-[#999]">{item.time}</div>
            </div>
            <div className="ml-3 flex items-center rounded-full bg-[#ffdca5] px-2 py-1 text-[15px] font-semibold text-white">
              <span className="mr-1 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#ffc21a] text-[11px] text-white shadow-[0_1px_3px_rgba(255,151,0,0.4)]">V</span>
              {item.points}
            </div>
          </div>
        ))}
      </div>
      <HomeIndicator />
    </div>
  );
}

function PointsRulesScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <TopNav title="积分规则" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-5 pb-8 pt-5">
        <div className="space-y-7 text-[15px] font-medium leading-[25px] text-[#333]">
          <section>
            <h2 className="text-[16px] font-bold leading-7 text-[#222]">一、积分获取规则</h2>
            <p>用户可通过多种合规途径获取积分，不同途径对应的积分获取标准明确且公开。</p>
          </section>

          <section>
            <h2 className="text-[16px] font-bold leading-7 text-[#222]">二、积分兑换规则</h2>
            <p>用户需在积分有效期内，按照规定的流程和要求兑换相应权益，兑换过程中需遵守平台相关规定。首先，兑换条件方面，用户积分账户内可用积分数量需达到兑换权益的最低积分要求，例如兑换一张50元加油卡需10000积分，兑换一份实物手套需500积分，具体兑换所需积分数量以平台实时展示为准；同时，用户账户需处于正常状态，不存在违规、冻结等情况，若账户异常，将无法进行积分兑换操作。其次，兑换流程清晰易懂，用户登录平台后，进入“积分商城”页面，浏览并选择心仪的兑换权益，点击“立即兑换”，系统将自动校验用户积分数量和账户状态，校验通过后，扣除相应积分并生成兑换订单，用户可在“我的订单”中查看兑换订单详情，实物礼品在兑换成功后，用户可通过订单详情依据兑换码信息前往办公室领取。最后，兑换限制明确，部分热门兑换权益设有兑换数量限制，先到先得，兑换成功后不可取消、不可更改、不可退换。</p>
          </section>

          <section>
            <h2 className="text-[16px] font-bold leading-7 text-[#222]">三、积分有效期规则</h2>
            <p>积分具有明确的有效期，用户需在有效期内合理使用积分，避免积分过期失效。首先，积分有效期计算方式为，用户每次获取的积分，自获取之日起至次年12月31日24时止为有效期，例如用户在2025年5月10日获取的积分，有效期至2026年12月31日24时，2025年12月30日获取的积分，同样有效期至2026年12月31日24时。其次，积分过期提醒机制完善，平台将在积分到期前30天，通过平台站内信息方式向用户发送积分过期提醒，提醒内容包含即将过期的积分数量、过期时间，若用户未登录查看使用，平台不承担责任。最后，积分过期后将自动清零，且无法恢复，用户可在“我的积分”页面实时查看积分余额、积分获取记录、积分使用记录以及积分有效期，以便及时掌握积分情况，合理规划积分使用。</p>
          </section>

          <section>
            <h2 className="text-[16px] font-bold leading-7 text-[#222]">四、其他补充规则</h2>
            <p>为保障积分兑换活动的公平、有序进行，特制定以下补充规则。首先，用户在积分获取、兑换过程中，需遵守国家相关法律法规以及平台的用户协议、积分规则等相关规定，不得通过作弊、欺诈、恶意刷单等违规手段获取积分或兑换权益，若经平台发现并核实，平台有权取消用户的积分获取资格、扣除违规获取的积分、冻结用户积分账户(冻结期限根据违规情节严重程度设定，最短7天，最长365天)，情节严重的，将永久封禁用户账户，且不承担任何赔偿责任。其次，平台有权根据业务发展需求、市场变化等情况，对积分获取途径、积分兑换权益、积分有效期计算方式等积分规则进行调整，调整后的规则将提前15天在平台首页显著位置进行公示，公示期满后正式生效，用户继续使用平台积分服务，即视为同意调整后的规则。最后，本积分兑换规则自2026年1月1日起正式施行，若与平台此前发布的相关规则不一致，以本规则为准，平台对本规则拥有最终解释权，用户在使用积分服务过程中如有疑问，可拨打平台客服热线联系方式客服人员联系咨询。</p>
          </section>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function MessageCenterScreen({ onBack, onOpenDetail }: { onBack: () => void; onOpenDetail: (message: MessageItem) => void }) {
  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <TopNav title="信息中心" onBack={onBack} />
      <div className="flex-1 overflow-y-auto bg-[#f5f5f5]">
        {MESSAGE_ITEMS.map((item) => (
          <button key={item.id} type="button" onClick={() => onOpenDetail(item)} className="flex min-h-[72px] w-full items-center border-b border-[#eeeeee] bg-white px-4 py-3 text-left active:bg-[#fafafa]">
            <div className={`relative mr-3 flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full ${item.type === "notice" ? "bg-[#ee6254]" : "bg-[#37b982]"}`}>
              {item.type === "notice" ? <MessageNoticeIcon /> : <MessageSafeIcon />}
              {item.unread ? <span className="absolute -right-[1px] -top-[1px] h-[8px] w-[8px] rounded-full bg-[#e60012]" /> : null}
            </div>
            <div className="min-w-0 flex-1">
              <div className="line-clamp-1 text-[15px] font-semibold leading-[22px] text-[#333]">{item.type === "notice" ? `【${item.category}类型】 ${item.title}` : item.title}</div>
              <div className="mt-[3px] line-clamp-1 text-[13px] font-medium leading-[19px] text-[#777]">{item.content}</div>
            </div>
            <div className="ml-3 self-start pt-[2px] text-[13px] font-medium text-[#777]">{item.time}</div>
          </button>
        ))}
      </div>
      <HomeIndicator />
    </div>
  );
}

function MessageDetailScreen({ message, onBack }: { message: MessageItem; onBack: () => void }) {
  return (
    <div className="flex h-full flex-col bg-[#f7f8fa]">
      <TopNav title="详情" onBack={onBack} />

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6">
        {/* 卡片容器 */}
        <div className="rounded-[12px] bg-white px-4 py-5 shadow-sm">
          {/* 标题 */}
          <h1 className="text-[20px] font-semibold leading-[28px] text-[#222]">
            {message.title}
          </h1>

          {/* 元信息 */}
          <div className="mt-4 flex flex-wrap items-center text-[13px] text-[#888]">
            <span>类型：{message.category}</span>
            <span className="mx-2">|</span>
            <span>发布单位：{message.publishUnit}</span>
          </div>

          {/* 分割线 */}
          <div className="mt-4 h-px bg-[#eee]" />

          {/* 正文 */}
          <div className="mt-5 text-[15px] leading-[26px] text-[#444] whitespace-pre-line">
            {message.detail}
          </div>
        </div>
      </div>

      <HomeIndicator />
    </div>
  );
}

function ExamModeScreen({ onBack, onStartExam }: { onBack: () => void; onStartExam: (exam: ExamItem) => void }) {
  return (
    <div className="flex h-full flex-col bg-[#f2f2f2]">
      <TopNav title="模拟考模式" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pb-8 pt-4">
        {EXAM_ITEMS.map((item) => (
          <div key={item.id} className="mb-4 rounded-[10px] bg-white px-4 py-5 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
            <div className="min-h-[52px] text-[16px] font-medium leading-[25px] text-[#333]">{item.title}</div>
            <button
              type="button"
              onClick={() => onStartExam(item)}
              className="mt-4 h-[40px] w-full rounded-[6px] bg-[#c91608] text-[15px] font-semibold text-white active:scale-[0.99]"
            >
              开始考试
            </button>
          </div>
        ))}
      </div>
      <HomeIndicator />
    </div>
  );
}

function ExamQuestionScreen({ exam, onBack, onSubmit }: { exam: ExamItem; onBack: () => void; onSubmit: () => void }) {
  const questionBank = [
    {
      type: "single",
      label: "单选题",
      title: "煤矿顶板管理中，属于直接顶的是？",
      options: [
        { key: "A", text: "基本顶" },
        { key: "B", text: "直接顶" },
        { key: "C", text: "老顶" },
        { key: "D", text: "底板" },
      ],
    },
    {
      type: "multiple",
      label: "多选题",
      title: "下列属于顶板管理重点检查内容的是？",
      options: [
        { key: "A", text: "支护质量" },
        { key: "B", text: "敲帮问顶" },
        { key: "C", text: "空顶作业" },
        { key: "D", text: "隐患处理" },
      ],
    },
    {
      type: "judge",
      label: "判断题",
      title: "进入作业地点前，应先检查顶板、煤帮和支护情况。",
      options: [
        { key: "A", text: "正确" },
        { key: "B", text: "错误" },
      ],
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(1);
  const [questionVariant, setQuestionVariant] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [favorite, setFavorite] = useState(false);
  const [remaining, setRemaining] = useState(exam.duration);
  const currentQuestion = questionBank[questionVariant];
  const isMultiple = currentQuestion.type === "multiple";

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mm = Math.floor(seconds / 60).toString().padStart(2, "0");
    const ss = (seconds % 60).toString().padStart(2, "0");
    return `${mm}:${ss}`;
  };

  const getRandomVariant = (current: number) => {
    if (questionBank.length <= 1) return current;
    let next = Math.floor(Math.random() * questionBank.length);
    if (next === current) next = (next + 1) % questionBank.length;
    return next;
  };

  const resetQuestionState = () => setSelectedOptions([]);

  const nextQuestion = () => {
    if (currentIndex >= exam.total) {
      onSubmit();
      return;
    }
    setCurrentIndex((prev) => Math.min(exam.total, prev + 1));
    setQuestionVariant((current) => getRandomVariant(current));
    resetQuestionState();
  };

  const prevQuestion = () => {
    setCurrentIndex((prev) => Math.max(1, prev - 1));
    setQuestionVariant((current) => getRandomVariant(current));
    resetQuestionState();
  };

  const handleSelectOption = (optionKey: string) => {
    if (isMultiple) {
      setSelectedOptions((prev) => (prev.includes(optionKey) ? prev.filter((key) => key !== optionKey) : [...prev, optionKey]));
      return;
    }
    setSelectedOptions([optionKey]);
  };

  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <div className="bg-[linear-gradient(180deg,#c03a18_0%,#d83d10_100%)] px-4 pb-[18px] pt-[26px] text-white">
        <HeaderStatus />
        <div className="relative mt-[22px] flex h-[34px] items-center justify-center">
          <button type="button" onClick={onBack} className="absolute left-0 flex h-[34px] w-[34px] items-center justify-center text-white">
            <CloseIcon />
          </button>
          <div className="flex items-center text-[17px] font-semibold">
            <HourglassIcon />
            <span className="ml-2">{formatTime(remaining)}</span>
          </div>
          <button type="button" onClick={() => setFavorite((prev) => !prev)} className={`absolute right-0 flex h-[34px] w-[34px] items-center justify-center ${favorite ? "text-[#ffe08a]" : "text-white"}`}>
            <StarIcon filled={favorite} />
          </button>
        </div>
      </div>

      <div className="flex h-[50px] items-center justify-between bg-white px-4">
        <div className="max-w-[270px] truncate text-[14px] font-medium text-[#9a9a9a]">挖掘工学“顶板管理”测试考试</div>
        <div className="text-[13px] font-semibold text-[#9b9b9b]"><span className="text-[19px] font-bold text-[#555]">{currentIndex}</span> / {exam.total}</div>
      </div>

      <div className="flex-1 overflow-y-auto pb-[98px] pt-3">
        <div className="rounded-t-[12px] bg-white px-4 pb-7 pt-5">
          <div className="inline-flex h-[28px] items-center rounded-[6px] bg-[#ff5b18] px-3 text-[14px] font-semibold text-white">{currentQuestion.label}</div>
          <div className="mt-7 text-[18px] font-semibold leading-[30px] text-[#333]">{currentQuestion.title}</div>
          <div className="mt-6 space-y-4">
            {currentQuestion.options.map((option) => {
              const active = selectedOptions.includes(option.key);
              return (
                <button key={option.key} type="button" onClick={() => handleSelectOption(option.key)} className="flex min-h-[32px] w-full items-center text-left active:scale-[0.995]">
                  <span className={`mr-3 flex h-[16px] w-[16px] shrink-0 items-center justify-center border ${active ? "border-[#ff5b18] bg-[#ff5b18]" : "border-[#8b8b8b] bg-white"}`}>
                    {active ? <span className="h-[7px] w-[7px] bg-white" /> : null}
                  </span>
                  <span className="text-[17px] font-medium leading-[26px] text-[#333]">{option.key}.{option.text}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 rounded-t-[8px] bg-white px-4 pb-6 pt-3 shadow-[0_-2px_8px_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-4">
          <button type="button" onClick={prevQuestion} className="h-[42px] flex-1 rounded-[6px] border border-[#ff5b18] bg-white text-[16px] font-semibold text-[#ff5b18] active:scale-[0.98]">上一题</button>
          <button type="button" onClick={nextQuestion} className="h-[42px] flex-1 rounded-[6px] bg-[#ff5b18] text-[16px] font-semibold text-white active:scale-[0.98]">{currentIndex >= exam.total ? "提交" : "下一题"}</button>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function ExamScoreScreen({ exam, onBack, onOpenAnalysis }: { exam: ExamItem; onBack: () => void; onOpenAnalysis: (mode: "all" | "wrong") => void }) {
  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <TopNav title="试卷得分" onBack={onBack} />
      <div className="flex h-[48px] items-center bg-white px-4">
        <div className="truncate text-[14px] font-medium text-[#999]">挖掘工学“顶板管理”测试考试</div>
      </div>
      <div className="flex-1 overflow-y-auto rounded-t-[12px] bg-white px-5 pt-10">
        <div className="relative mx-auto h-[218px] w-[310px]">
          <div className="absolute left-[55px] top-[72px] h-[64px] w-[202px] bg-[#d83d3d]" />
          <div className="absolute left-[81px] top-[26px] flex h-[168px] w-[168px] items-center justify-center rounded-full bg-[#ffd64d] text-center text-[26px] font-bold leading-[39px] text-white">
            恭喜<br />测试通过
          </div>
          <div className="absolute left-[32px] top-[132px] h-0 w-0 border-y-[28px] border-r-[54px] border-y-transparent border-r-[#d83d3d]" />
          <div className="absolute right-[28px] top-[132px] h-0 w-0 border-y-[28px] border-l-[54px] border-y-transparent border-l-[#d83d3d]" />
          <div className="absolute left-[64px] top-[154px] flex h-[50px] w-[224px] items-center justify-center bg-[#f04d4f] text-[16px] font-bold text-white">得分： 87 分</div>
          <div className="absolute left-[76px] top-0 text-[22px] text-[#fff2c9]">·</div>
          <div className="absolute left-[160px] top-[-4px] text-[32px] text-[#fff2c9]">★</div>
          <div className="absolute right-[46px] top-[78px] h-[48px] w-[4px] rotate-45 rounded-full bg-[#fff0c3]" />
          <div className="absolute right-[30px] top-[84px] h-[48px] w-[4px] rotate-45 rounded-full bg-[#fff0c3]" />
        </div>

        <div className="mx-auto mt-3 w-[180px] space-y-5 text-[15px] font-semibold text-[#333]">
          <div className="flex justify-between"><span>正确题数：</span><span>42 道</span></div>
          <div className="flex justify-between"><span>错误题数：</span><span>8 道</span></div>
          <div className="flex justify-between"><span>用时(分)：</span><span>118.07</span></div>
        </div>

        <div className="mt-[150px] space-y-3 px-1">
          <button type="button" onClick={() => onOpenAnalysis("all")} className="h-[46px] w-full rounded-[6px] bg-[#ff5b18] text-[16px] font-semibold text-white active:scale-[0.99]">查看全部解析</button>
          <button type="button" onClick={() => onOpenAnalysis("wrong")} className="h-[46px] w-full rounded-[6px] bg-[#ef5b1b] text-[16px] font-semibold text-white active:scale-[0.99]">查看错题解析</button>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function ExamAnalysisScreen({ exam, mode, onBack }: { exam: ExamItem; mode: "all" | "wrong"; onBack: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(mode === "wrong" ? 1 : 2);
  const [favorite, setFavorite] = useState(false);
  const total = mode === "wrong" ? 8 : exam.total;
  const isWrong = true;
  const options = [
    { key: "A", text: "基本顶" },
    { key: "B", text: "直接顶" },
    { key: "C", text: "老顶" },
    { key: "D", text: "底板" },
  ];

  const prevQuestion = () => setCurrentIndex((prev) => Math.max(1, prev - 1));
  const nextQuestion = () => setCurrentIndex((prev) => Math.min(total, prev + 1));

  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <div className="bg-[linear-gradient(180deg,#c03a18_0%,#d83d10_100%)] px-4 pb-[18px] pt-[26px] text-white">
        <HeaderStatus />
        <div className="relative mt-[22px] flex h-[34px] items-center justify-center">
          <button type="button" onClick={onBack} className="absolute left-0 flex h-[34px] w-[34px] items-center justify-center text-white"><CloseIcon /></button>
          <div className="text-[20px] font-bold tracking-[0.5px]">试卷解析</div>
          <button type="button" onClick={() => setFavorite((prev) => !prev)} className={`absolute right-0 flex h-[34px] w-[34px] items-center justify-center ${favorite ? "text-[#ffe08a]" : "text-white"}`}><StarIcon filled={favorite} /></button>
        </div>
      </div>

      <div className="flex h-[50px] items-center justify-between bg-white px-4">
        <div className="max-w-[270px] truncate text-[14px] font-medium text-[#9a9a9a]">挖掘工学“顶板管理”测试考试</div>
        <div className="text-[13px] font-semibold text-[#9b9b9b]"><span className="text-[19px] font-bold text-[#555]">{currentIndex}</span> / {mode === "wrong" ? 120 : exam.total}</div>
      </div>

      <div className="flex-1 overflow-y-auto pb-[98px]">
        <div className="rounded-t-[12px] bg-white px-4 pb-7 pt-5">
          <div className="inline-flex h-[28px] items-center rounded-[6px] bg-[#ff5b18] px-3 text-[14px] font-semibold text-white">单选题</div>
          <div className="mt-7 text-[20px] font-semibold leading-[32px] text-[#333]">煤矿顶板管理中，属于直接顶的是?</div>
          <div className="mt-6 space-y-4">
            {options.map((option) => {
              const correct = option.key === "B";
              const userWrong = isWrong && option.key === "A";
              return (
                <div key={option.key} className="flex min-h-[34px] w-full items-center text-left">
                  <span className={`mr-3 flex h-[15px] w-[15px] shrink-0 items-center justify-center border ${correct ? "border-[#61b800] text-[#61b800]" : userWrong ? "border-[#e50022] text-[#e50022]" : "border-[#8b8b8b] text-transparent"}`}>{correct || userWrong ? <CheckSmallIcon /> : null}</span>
                  <span className="text-[19px] font-medium leading-[28px] text-[#333]">{option.key}.{option.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-3 bg-white px-4 pb-9 pt-5">
          <div className="rounded-[8px] bg-[#eeeeee] px-4 py-4">
            <div className="flex items-center justify-between text-[15px] font-semibold text-[#999]">
              <div>正确答案： <span className="text-[#61b800]">B</span></div>
              <div>你的答案： <span className="text-[#e50022]">A</span></div>
            </div>
          </div>
          <div className="mt-6 text-[17px] font-bold leading-6 text-[#111]">| 答案解析:</div>
          <div className="mt-4 text-[15px] font-semibold leading-8 text-[#111]">直接顶是直接位于煤层之上的岩层，通常较薄且易冒落。</div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 rounded-t-[8px] bg-white px-4 pb-6 pt-3 shadow-[0_-2px_8px_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-4">
          <button type="button" onClick={prevQuestion} className="h-[42px] flex-1 rounded-[6px] border border-[#ff5b18] bg-white text-[16px] font-semibold text-[#ff5b18] active:scale-[0.98]">上一题</button>
          <button type="button" onClick={nextQuestion} className="h-[42px] flex-1 rounded-[6px] bg-[#ff5b18] text-[16px] font-semibold text-white active:scale-[0.98]">下一题</button>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function PracticeModeScreen({ onBack, onOpenQuestion }: { onBack: () => void; onOpenQuestion: (practice: PracticeItem) => void }) {
  const categories = ["采", "掘", "机", "运", "通"]; 
  const categoryPracticeMap: PracticeItem[] = categories.map((category, index) => ({
    id: 100 + index,
    title: `${category}专业安全知识练习题`,
    desc: "按专业分类维护的试题",
    done: 0,
    total: 120,
  }));

  return (
    <div className="flex h-full flex-col bg-[#f3f3f3]">
      <TopNav title="练习模式" onBack={onBack} />
      <div className="flex-1 overflow-y-auto pb-8">
        <div className="px-4 pt-3">
          <SearchBox />
        </div>

        <div className="mt-3 flex items-center justify-between bg-white px-5 pb-3 pt-4">
          {categories.map((item, index) => (
            <button key={item} type="button" onClick={() => onOpenQuestion(categoryPracticeMap[index])} className="flex flex-col items-center active:scale-[0.98]">
              <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#d9d9d9]">
                <PracticeCategoryIcon index={index} />
              </div>
              <span className="mt-2 text-[15px] font-medium leading-none text-[#333]">{item}</span>
            </button>
          ))}
        </div>

        <div className="px-4 pt-3">
          {PRACTICE_ITEMS.map((item) => (
            <PracticeCard key={item.id} item={item} onStart={() => onOpenQuestion(item)} />
          ))}
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function PracticeCard({ item, onStart }: { item: PracticeItem; onStart: () => void }) {
  const percent = item.total === 0 ? 0 : Math.round((item.done / item.total) * 100);
  const progressWidth = item.done === 0 ? 0 : Math.max(8, percent);

  return (
    <div className="mb-3 rounded-[12px] bg-white px-4 py-4 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
      <div className="text-[17px] font-medium leading-[24px] text-[#303030]">{item.title}</div>
      <div className="mt-2 text-[13px] font-medium leading-[20px] text-[#999]">{item.desc}</div>

      <div className="mt-4 flex h-[16px] items-center rounded-full bg-[#eeeeee]">
        <div className="h-full rounded-full bg-[#f5c1c3]" style={{ width: `${progressWidth}%` }} />
        <div className={`${item.done === 0 ? "ml-0" : "-ml-[10px]"} flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#d43b20] text-white`}>
          <LightningIcon />
        </div>
        <span className="ml-1 text-[13px] font-medium leading-none text-[#ff4c3d]">{item.done}/{item.total}</span>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="text-[14px] font-semibold text-[#999]">
          正确率 <span className="ml-2 text-[#667a91]">{typeof item.accuracy === "number" ? `${item.accuracy}%` : "暂无"}</span>
        </div>
        <button type="button" onClick={onStart} className="h-[32px] rounded-full bg-[#ff5b18] px-5 text-[14px] font-semibold text-white shadow-[0_3px_8px_rgba(255,91,24,0.24)] active:scale-[0.98]">
          开始练习
        </button>
      </div>
    </div>
  );
}

function PracticeQuestionScreen({ practice, onBack }: { practice: PracticeItem; onBack: () => void }) {
  const questionBank = [
    {
      type: "single",
      label: "单选题",
      title: "煤矿顶板管理中，属于直接顶的是？",
      options: [
        { key: "A", text: "基本顶" },
        { key: "B", text: "直接顶" },
        { key: "C", text: "老顶" },
        { key: "D", text: "底板" },
      ],
      correctAnswers: ["B"],
      analysis: "直接顶是直接位于煤层之上的岩层，通常较薄且易冒落。",
    },
    {
      type: "multiple",
      label: "多选题",
      title: "下列属于煤矿安全生产管理重点内容的是？",
      options: [
        { key: "A", text: "风险辨识" },
        { key: "B", text: "隐患排查" },
        { key: "C", text: "违章作业" },
        { key: "D", text: "应急处置" },
      ],
      correctAnswers: ["A", "B", "D"],
      analysis: "煤矿安全生产管理重点包括风险辨识、隐患排查、应急处置等内容，违章作业属于应当杜绝的行为。",
    },
    {
      type: "judge",
      label: "判断题",
      title: "煤矿作业人员发现事故隐患时，应当及时报告现场负责人或安全管理人员。",
      options: [
        { key: "A", text: "正确" },
        { key: "B", text: "错误" },
      ],
      correctAnswers: ["A"],
      analysis: "发现事故隐患应及时报告并按规定处置，避免隐患扩大造成事故。",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(2);
  const [questionVariant, setQuestionVariant] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [favorite, setFavorite] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const total = practice.total || 120;
  const currentQuestion = questionBank[questionVariant];
  const isMultiple = currentQuestion.type === "multiple";
  const selectedAnswerText = selectedOptions.length ? selectedOptions.slice().sort().join("、") : "未选";
  const correctAnswerText = currentQuestion.correctAnswers.slice().sort().join("、");

  const resetQuestionState = () => {
    setSelectedOptions([]);
    setShowAnalysis(false);
  };

  const getRandomVariant = (current: number) => {
    if (questionBank.length <= 1) return current;
    let next = Math.floor(Math.random() * questionBank.length);
    if (next === current) next = (next + 1) % questionBank.length;
    return next;
  };

  const prevQuestion = () => {
    setCurrentIndex((prev) => Math.max(1, prev - 1));
    setQuestionVariant((current) => getRandomVariant(current));
    resetQuestionState();
  };

  const nextQuestion = () => {
    setCurrentIndex((prev) => Math.min(total, prev + 1));
    setQuestionVariant((current) => getRandomVariant(current));
    resetQuestionState();
  };

  const handleSelectOption = (optionKey: string) => {
    if (isMultiple) {
      setSelectedOptions((prev) => (prev.includes(optionKey) ? prev.filter((key) => key !== optionKey) : [...prev, optionKey]));
      return;
    }
    setSelectedOptions([optionKey]);
  };

  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <TopNav title="练习" onBack={onBack} />

      <div className="flex h-[50px] items-center justify-between bg-white px-4">
        <div className="max-w-[270px] truncate text-[14px] font-medium text-[#9a9a9a]">{practice.title}</div>
        <div className="text-[13px] font-semibold text-[#9b9b9b]">
          <span className="text-[19px] font-bold text-[#555]">{currentIndex}</span>
          <span className="mx-[3px]">/</span>
          <span>{total}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-[116px] pt-3">
        <div className="rounded-t-[12px] bg-white px-4 pb-7 pt-5">
          <div className="inline-flex h-[28px] items-center rounded-[6px] bg-[#ff5b18] px-3 text-[14px] font-semibold text-white">
            {currentQuestion.label}
          </div>

          <div className="mt-7 text-[18px] font-semibold leading-[30px] text-[#333]">
            {currentQuestion.title}
          </div>

          <div className="mt-6 space-y-4">
            {currentQuestion.options.map((option) => {
              const active = selectedOptions.includes(option.key);
              const isCorrect = showAnalysis && currentQuestion.correctAnswers.includes(option.key);
              const isWrong = showAnalysis && active && !currentQuestion.correctAnswers.includes(option.key);
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => handleSelectOption(option.key)}
                  className="flex min-h-[32px] w-full items-center text-left active:scale-[0.995]"
                >
                  <span className={`mr-3 flex h-[16px] w-[16px] shrink-0 items-center justify-center border ${isCorrect ? "border-[#61b800] bg-white text-[#61b800]" : isWrong ? "border-[#e50022] bg-white text-[#e50022]" : active ? "border-[#ff5b18] bg-[#ff5b18] text-white" : "border-[#8b8b8b] bg-white"}`}>
                    {showAnalysis && (isCorrect || isWrong) ? <CheckSmallIcon /> : active ? <span className="h-[7px] w-[7px] bg-white" /> : null}
                  </span>
                  <span className="text-[17px] font-medium leading-[26px] text-[#333]">
                    {option.key}.{option.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {showAnalysis ? (
          <div className="mt-3 bg-white px-4 pb-8 pt-5">
            <div className="rounded-[8px] bg-[#eeeeee] px-4 py-4">
              <div className="flex items-center justify-between text-[16px] font-semibold text-[#999]">
                <div>正确答案：<span className="text-[#61b800]">{correctAnswerText}</span></div>
                <div>你的答案：<span className="text-[#e50022]">{selectedAnswerText}</span></div>
              </div>
            </div>
            <div className="mt-6 text-[17px] font-bold leading-6 text-[#111]">| 答案解析:</div>
            <div className="mt-4 text-[16px] font-semibold leading-8 text-[#111]">
              {currentQuestion.analysis}
            </div>
          </div>
        ) : null}
      </div>

      <div className="absolute bottom-0 left-0 right-0 rounded-t-[8px] bg-white px-4 pb-6 pt-3 shadow-[0_-2px_8px_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setShowAnalysis((prev) => !prev)} className="flex w-[54px] flex-col items-center text-[#999] active:scale-[0.98]">
            <EditIcon />
            <span className="mt-1 text-[12px] font-medium leading-none">{showAnalysis ? "关闭解析" : "查看解析"}</span>
          </button>
          <button type="button" onClick={() => setFavorite((prev) => !prev)} className={`flex w-[54px] flex-col items-center active:scale-[0.98] ${favorite ? "text-[#ff5b18]" : "text-[#999]"}`}>
            <StarIcon filled={favorite} />
            <span className="mt-1 text-[12px] font-medium leading-none">收藏习题</span>
          </button>
          <button type="button" onClick={prevQuestion} className="ml-auto h-[40px] w-[106px] rounded-[6px] border border-[#ff5b18] bg-white text-[15px] font-semibold text-[#ff5b18] active:scale-[0.98]">
            上一题
          </button>
          <button type="button" onClick={nextQuestion} className="h-[40px] w-[106px] rounded-[6px] bg-[#ff5b18] text-[15px] font-semibold text-white active:scale-[0.98]">
            下一题
          </button>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function BookshelfScreen({ onBack, onOpenDetail }: { onBack: () => void; onOpenDetail: (book: BookItem) => void }) {
  return (
    <div className="flex h-full flex-col bg-[#f5f5f5]">
      <TopNav title="书架" onBack={onBack} />

      {/* 搜索 */}
      <div className="px-4 pt-4">
        <div className="flex h-[40px] items-center rounded-[6px] bg-[#f2f3f5] px-3">
          <SearchIcon />
          <input
            className="ml-2 flex-1 bg-transparent text-[14px] text-[#333] outline-none placeholder:text-[#bfc4cc]"
            placeholder="请输入书名搜索"
          />
        </div>
      </div>

      {/* 列表 */}
      <div className="flex-1 overflow-y-auto px-4 pb-6 pt-5">
        <div className="grid grid-cols-2 gap-x-[12px] gap-y-[18px]">
          {BOOK_ITEMS.map((book) => (
            <button
              key={book.id}
              type="button"
              onClick={() => onOpenDetail(book)}
              className="rounded-[10px] bg-white px-3 pb-3 pt-3 text-center shadow-[0_2px_6px_rgba(0,0,0,0.04)] active:scale-[0.98]"
            >
              <BookCover item={book} />

              {/* 标题 */}
              <div className="mt-3 line-clamp-2 text-[14px] font-medium leading-[20px] text-[#222]">
                {book.title}
              </div>
            </button>
          ))}
        </div>
      </div>

      <HomeIndicator />
    </div>
  );
}

function BookCover({ item }: { item: BookItem }) {
  if (item.coverStyle === "blue") {
    return (
      <div className="mx-auto flex h-[158px] w-[112px] items-center justify-center rounded-[2px] bg-[linear-gradient(90deg,#2f6caf_0%,#5c99dc_100%)] shadow-[10px_8px_0_rgba(0,0,0,0.08)]">
        <div className="px-3 text-center text-white">
          <div className="text-[10px] leading-4">煤矿安全法规专家解读</div>
          <div className="mt-4 border-y border-white/70 py-2 text-[16px] font-bold leading-6">煤矿安全相关法律法规</div>
          <div className="mt-10 text-[9px]">中国矿业大学出版社</div>
        </div>
      </div>
    );
  }
  if (item.coverStyle === "orange") {
    return (
      <div className="mx-auto h-[158px] w-[112px] rounded-[2px] bg-white p-3 shadow-[0_6px_12px_rgba(0,0,0,0.12)]">
        <div className="flex h-full flex-col justify-between border border-[#f0f0f0] bg-[linear-gradient(180deg,#ffffff_0%,#fff_42%,#f47b2a_43%,#f4b35f_100%)] px-2 py-4">
          <div className="text-[16px] font-bold text-[#222]">机电安全工程</div>
          <div className="text-[10px] text-[#555]">主编 刘双跃</div>
          <div className="text-[28px] text-white/75">⚙︎⚙︎</div>
        </div>
      </div>
    );
  }
  if (item.coverStyle === "cyan") {
    return (
      <div className="mx-auto h-[158px] w-[112px] rounded-[2px] bg-white p-3 shadow-[0_6px_12px_rgba(0,0,0,0.12)]">
        <div className="flex h-full flex-col justify-between border border-[#eaeaea] bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_45%,#1494d2_46%,#6fc4f0_100%)] px-2 py-4">
          <div className="text-[17px] font-bold leading-6 text-[#222]">安全员<br />专业管理实务</div>
          <div className="text-[10px] text-[#555]">第2版</div>
          <div className="text-[9px] text-[#555]">中国矿业出版社</div>
        </div>
      </div>
    );
  }
  return (
    <div className="mx-auto h-[158px] w-[112px] rounded-[2px] bg-white p-3 shadow-[0_6px_12px_rgba(0,0,0,0.12)]">
      <div className="flex h-full flex-col justify-between border border-[#ececec] bg-[linear-gradient(180deg,#fff_0%,#fff_42%,#1d794d_43%,#0f5c3b_100%)] px-2 py-4">
        <div className="text-[18px] font-bold tracking-[3px] text-[#222]">煤矿安全</div>
        <div className="text-[10px] text-[#555]">中等职业教育规划教材</div>
        <div className="text-[9px] text-[#666]">煤炭工业出版社</div>
      </div>
    </div>
  );
}

function BookDetailScreen({ book, initialPage, onBack, onProgressChange }: { book: BookItem; initialPage: number; onBack: () => void; onProgressChange: (bookId: number, page: number) => void }) {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const progress = Math.round((currentPage / book.totalPages) * 100);

  useEffect(() => {
    onProgressChange(book.id, currentPage);
  }, [book.id, currentPage, onProgressChange]);

  const prevPage = () => setCurrentPage((page) => Math.max(1, page - 1));
  const nextPage = () => setCurrentPage((page) => Math.min(book.totalPages, page + 1));

  return (
    <div className="flex h-full flex-col bg-[#f3f3f3]">
      <TopNav title="书籍详情" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 py-4 pb-8">
        <div className="rounded-[10px] bg-white p-4">
          <div className="flex gap-4">
            <div className="shrink-0"><BookCover item={book} /></div>
            <div className="flex min-w-0 flex-1 flex-col pt-1">
              <div className="line-clamp-2 text-[18px] font-bold leading-7 text-[#222]">{book.title}</div>
              <div className="mt-3 space-y-2 text-[12px] leading-5 text-[#888]">
                <div>来源：安全学习资源库</div>
                <div className="flex items-center gap-1.5"><EyeIcon />{book.views}次浏览</div>
              </div>

              <div className="mt-auto pt-4">
                <div className="flex items-center justify-between text-[12px] text-[#666]">
                  <span>上次阅读：第 {currentPage} 页</span>
                  <span>{progress}%</span>
                </div>
                <div className="mt-2 h-[5px] overflow-hidden rounded-full bg-[#ececec]">
                  <div className="h-full rounded-full bg-[#d83d10]" style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-2 rounded-[10px] bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-[16px] font-semibold text-[#222]">PDF在线预览</div>
            <div className="text-[12px] text-[#999]">{currentPage}/{book.totalPages}</div>
          </div>
          <div className="min-h-[360px] rounded-[6px] border border-[#eee] bg-[#fafafa] p-4">
            <div className="rounded-[4px] bg-white px-5 py-8 text-center shadow-inner">
              <div className="text-[18px] font-bold text-[#222]">{book.title.replace(/[《》]/g, "")}</div>
              <div className="mt-3 text-[12px] text-[#777]">第 {currentPage} 页 / 共 {book.totalPages} 页</div>
              <div className="mx-auto mt-6 h-px w-full bg-[#eee]" />
              <div className="mt-6 space-y-4 text-left text-[14px] leading-7 text-[#555]">
                <p>本页为PDF在线预览模拟内容。系统会在用户翻页、返回或再次进入时保存最近阅读页码。</p>
                <p>阅读内容示例：煤矿安全管理应坚持风险预控、隐患闭环、岗位达标和持续改进原则。</p>
                <p>当前阅读位置已记录为第 {currentPage} 页，二次进入本书时自动恢复。</p>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <button type="button" onClick={prevPage} className="h-[42px] flex-1 rounded-full bg-[#f5f5f5] text-[14px] font-medium text-[#333]">上一页</button>
            <button type="button" onClick={nextPage} className="h-[42px] flex-1 rounded-full bg-[#d83d10] text-[14px] font-medium text-white">下一页</button>
          </div>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

function DutyListScreen({ onBack, onOpenDetail }: { onBack: () => void; onOpenDetail: (item: DutyItem) => void }) {
  return (
    <div className="flex h-full flex-col bg-[#f2f2f2]">
      <TopNav title="岗位责任制" onBack={onBack} />
      <div className="px-4 pt-3">
        <SearchBox />
      </div>
      <div className="mt-5 flex-1 overflow-y-auto pb-8">
        {DUTY_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenDetail(item)}
            className="mb-2 flex min-h-[104px] w-full items-center bg-white px-4 py-4 text-left shadow-[0_1px_0_rgba(0,0,0,0.04)] active:bg-[#fafafa]"
          >
            <div className="mr-4 flex h-[72px] w-[138px] shrink-0 items-center justify-center rounded-[2px] bg-[#fffefe] px-2">
              <div className="text-center text-[#161616]">
                <div className="text-[13px] font-semibold leading-[18px] tracking-[-0.4px]">岗位标准化作业标准(暂行)</div>
                <div className="mt-3 text-[9px] leading-none text-[#444]">（{item.subTitle}）</div>
              </div>
            </div>
            <div className="flex min-h-[72px] min-w-0 flex-1 flex-col justify-between py-[2px]">
              <div className="line-clamp-2 text-[16px] font-semibold leading-[23px] text-[#303030]">{item.title}</div>
              <div className="mt-3 text-[14px] font-medium text-[#666]">发布时间:{item.date}</div>
            </div>
          </button>
        ))}
      </div>
      <HomeIndicator />
    </div>
  );
}

function DutyDetailScreen({ item, onBack }: { item: DutyItem; onBack: () => void }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(18 + item.id);
  const [shareOpen, setShareOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([
    { id: 1, user: "培训管理员", text: "该岗位标准已同步到班前学习。", time: "刚刚" },
    { id: 2, user: "区队负责人", text: "建议结合现场作业流程进行讲解。", time: "20分钟前" },
  ]);

  const handleLike = () => {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  const handleSubmitComment = () => {
    const text = commentText.trim();
    if (!text) return;
    setComments((prev) => [{ id: Date.now(), user: "当前用户", text, time: "刚刚" }, ...prev]);
    setCommentText("");
  };

  return (
    <div className="flex h-full flex-col bg-[#f3f3f3]">
      <TopNav title="岗标详情" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 py-4 pb-[92px]">
        <div className="overflow-hidden rounded-[8px] bg-white">
          <div className="px-4 pb-4 pt-5">
            <div className="mb-3 flex items-center gap-2">
              <span className="rounded-full bg-[#fff1ec] px-3 py-[5px] text-[12px] font-semibold text-[#d83d10]">岗位责任制</span>
              
            </div>
            <h1 className="text-[20px] font-bold leading-[30px] text-[#1f1f1f]">{item.title}</h1>
            <div className="mt-4 rounded-[6px] bg-[#fafafa] px-3 py-3">
              <div className="grid grid-cols-2 gap-y-2 text-[12px] leading-5 text-[#8c8c8c]">
                <div className="flex items-center gap-1.5"><SourceIcon /><span className="truncate">来源：{item.source}</span></div>
                <div className="flex items-center gap-1.5"><CalendarIcon /><span>{item.date}</span></div>
                <div className="flex items-center gap-1.5"><EyeIcon /><span>{item.views}次浏览</span></div>
                <div className="flex items-center gap-1.5"><CommentMiniIcon /><span>{comments.length}条评论</span></div>
              </div>
            </div>
          </div>
          <div className="h-px bg-[#eeeeee]" />
          <div className="px-4 pb-5 pt-4">
            <div className="rounded-[8px] border border-[#ececec] bg-[#fafafa] p-3">
              <div className="mb-3 flex items-center gap-3 rounded-[6px] bg-white p-3">
                <div className="flex h-[62px] w-[54px] shrink-0 flex-col items-center justify-center rounded-[6px] bg-[#e5483f] text-white">
                  <FileIcon />
                  <span className="mt-1 text-[11px] font-bold uppercase">pdf</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="line-clamp-2 text-[15px] font-semibold leading-6 text-[#333]">{item.title}.pdf</div>
                  <div className="mt-1 text-[12px] text-[#999]">在线预览 · 岗位标准化作业标准</div>
                </div>
              </div>
              <div className="rounded-[4px] bg-white px-5 py-8 text-center text-[#222] shadow-inner">
                <div className="text-[17px] font-semibold">岗位标准化作业标准（暂行）</div>
                <div className="mt-5 text-[13px] text-[#444]">（{item.subTitle}）</div>
                <div className="mx-auto mt-7 h-px w-full bg-[#eee]" />
                <div className="mt-6 space-y-3 text-left text-[13px] leading-6 text-[#555]">
                  <p>一、严格执行岗位操作流程，按章作业，杜绝违章操作。</p>
                  <p>二、作业前开展风险辨识，确认设备、环境、人员状态符合要求。</p>
                  <p>三、发现异常情况及时汇报并按规定处置，确保安全生产。</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-[6px] bg-white px-4 py-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-[17px] font-semibold text-[#222]">评论</div>
            <div className="text-[12px] text-[#999]">{comments.length}条</div>
          </div>
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="border-b border-[#f0f0f0] pb-3 last:border-b-0 last:pb-0">
                <div className="flex items-center justify-between"><div className="text-[14px] font-semibold text-[#555]">{comment.user}</div><div className="text-[11px] text-[#aaa]">{comment.time}</div></div>
                <div className="mt-2 text-[14px] leading-6 text-[#333]">{comment.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 border-t border-[#eeeeee] bg-white px-3 pb-3 pt-2">
        <div className="flex items-center gap-2">
          <input value={commentText} onChange={(event) => setCommentText(event.target.value)} placeholder="写评论..." className="h-[38px] flex-1 rounded-full bg-[#f5f5f5] px-4 text-[14px] outline-none placeholder:text-[#aaa]" />
          <button type="button" onClick={handleSubmitComment} className="h-[38px] rounded-full bg-[#d83d10] px-3 text-[13px] font-semibold text-white">发送</button>
          <button type="button" onClick={handleLike} className={`flex h-[38px] min-w-[54px] items-center justify-center gap-1 rounded-full px-2 text-[13px] ${liked ? "bg-[#fff1ec] text-[#d83d10]" : "bg-[#f6f6f6] text-[#666]"}`}><LikeIcon filled={liked} />{likeCount}</button>
          <button type="button" onClick={() => setShareOpen(true)} className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#f6f6f6] text-[#666]"><ShareIcon /></button>
        </div>
      </div>
      {shareOpen ? <ShareSheet onClose={() => setShareOpen(false)} /> : null}
      <HomeIndicator />
    </div>
  );
}

function ResourceCard({ article, onClick }: { article: ArticleItem; onClick: () => void }) {
  if (article.type === "articleImage") return <ArticleImageCard article={article} onClick={onClick} />;
  if (article.type === "videoOnly") return <VideoOnlyCard article={article} onClick={onClick} />;
  if (article.type === "videoText") return <VideoTextCard article={article} onClick={onClick} />;
  if (article.type === "file") return <FileCard article={article} onClick={onClick} />;
  return <ArticleTextCard article={article} onClick={onClick} />;
}

function CardMeta({ article }: { article: ArticleItem }) {
  return <div className="mt-3 flex items-center justify-between text-[11px] text-[#999]"><span className="rounded bg-[#f7ebe6] px-2 py-[2px] text-[#7d5c4c]">{article.category}</span><span>{article.date}</span></div>;
}

function ArticleTextCard({ article, onClick }: { article: ArticleItem; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="mx-4 mt-3 block w-[calc(100%-32px)] rounded-[4px] bg-white px-3 py-3 text-left active:scale-[0.995]"><div className="text-[15px] font-medium leading-[23px] text-[#333]">{article.title}</div><p className="mt-2 line-clamp-2 text-[13px] leading-[20px] text-[#777]">{article.content}</p><CardMeta article={article} /></button>;
}

function ArticleImageCard({ article, onClick }: { article: ArticleItem; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="mx-4 mt-3 block w-[calc(100%-32px)] rounded-[4px] bg-white p-3 text-left active:scale-[0.995]"><div className="flex gap-3"><div className="flex-1"><div className="line-clamp-2 text-[15px] font-medium leading-[23px] text-[#333]">{article.title}</div><p className="mt-2 line-clamp-2 text-[13px] leading-[19px] text-[#777]">{article.content}</p></div><img src={article.cover} alt="" className="h-[78px] w-[96px] shrink-0 rounded-[3px] object-cover" /></div><CardMeta article={article} /></button>;
}

function VideoOnlyCard({ article, onClick }: { article: ArticleItem; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="mx-4 mt-3 block w-[calc(100%-32px)] overflow-hidden rounded-[4px] bg-white text-left active:scale-[0.995]"><div className="relative h-[165px] w-full"><img src={article.cover} alt="" className="h-full w-full object-cover" /><div className="absolute inset-0 bg-black/15" /><div className="absolute left-1/2 top-1/2 flex h-[48px] w-[48px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white"><PlayIcon /></div><span className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-[2px] text-[11px] text-white">{article.duration}</span></div><div className="px-3 py-3"><div className="line-clamp-2 text-[15px] font-medium leading-[23px] text-[#333]">{article.title}</div><CardMeta article={article} /></div></button>;
}

function VideoTextCard({ article, onClick }: { article: ArticleItem; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="mx-4 mt-3 block w-[calc(100%-32px)] rounded-[4px] bg-white p-3 text-left active:scale-[0.995]"><div className="grid grid-cols-2 gap-3"><div className="relative h-[106px] overflow-hidden rounded-[3px]"><img src={article.cover} alt="" className="h-full w-full object-cover" /><div className="absolute inset-0 bg-black/10" /><div className="absolute left-1/2 top-1/2 flex h-[34px] w-[34px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white"><PlayIcon small /></div><span className="absolute bottom-1 right-1 rounded bg-black/60 px-1.5 py-[1px] text-[10px] text-white">{article.duration}</span></div><div><div className="line-clamp-2 text-[15px] font-medium leading-[23px] text-[#333]">{article.title}</div><p className="mt-2 line-clamp-2 text-[13px] leading-[19px] text-[#777]">{article.content}</p></div></div><CardMeta article={article} /></button>;
}

function FileCard({ article, onClick }: { article: ArticleItem; onClick: () => void }) {
  const ext = article.fileExt || "pdf";
  return <button type="button" onClick={onClick} className="mx-4 mt-3 block w-[calc(100%-32px)] rounded-[4px] bg-white p-3 text-left active:scale-[0.995]"><div className="flex items-center gap-3"><div className={`flex h-[58px] w-[50px] shrink-0 flex-col items-center justify-center rounded-[4px] text-white ${ext === "xls" ? "bg-[#20a162]" : ext === "doc" ? "bg-[#3478f6]" : "bg-[#e5483f]"}`}><FileIcon /><span className="mt-1 text-[10px] font-bold uppercase">{ext}</span></div><div className="min-w-0 flex-1"><div className="line-clamp-2 text-[15px] font-medium leading-[23px] text-[#333]">{article.fileName || article.title}</div><p className="mt-2 line-clamp-1 text-[13px] text-[#888]">点击查看文件详情</p></div></div><CardMeta article={article} /></button>;
}

function ArticleDetailScreen({ article, onBack }: { article: ArticleItem; onBack: () => void }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(12 + article.id);
  const [shareOpen, setShareOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([
    { id: 1, user: "安全管理员", text: "内容很实用，已组织班前会学习。", time: "刚刚" },
    { id: 2, user: "生产技术部", text: "建议结合岗位标准化同步宣贯。", time: "10分钟前" },
  ]);
  const handleLike = () => { setLiked((prev) => !prev); setLikeCount((prev) => (liked ? prev - 1 : prev + 1)); };
  const handleSubmitComment = () => { const text = commentText.trim(); if (!text) return; setComments((prev) => [{ id: Date.now(), user: "当前用户", text, time: "刚刚" }, ...prev]); setCommentText(""); };

  return (
    <div className="flex h-full flex-col bg-[#f3f3f3]">
      <TopNav title="详情" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 py-4 pb-[92px]">
        <div className="overflow-hidden rounded-[8px] bg-white"><div className="px-4 pb-4 pt-5"><div className="mb-3 flex items-center gap-2"><span className="rounded-full bg-[#fff1ec] px-3 py-[5px] text-[12px] font-semibold text-[#d83d10]">{article.category}</span></div><h1 className="text-[21px] font-bold leading-[32px] tracking-[0.2px] text-[#1f1f1f]">{article.title}</h1><div className="mt-4 rounded-[6px] bg-[#fafafa] px-3 py-3"><div className="grid grid-cols-2 gap-y-2 text-[12px] leading-5 text-[#8c8c8c]"><div className="flex items-center gap-1.5"><SourceIcon /><span className="truncate">来源：{article.source}</span></div><div className="flex items-center gap-1.5"><CalendarIcon /><span>{article.date}</span></div><div className="flex items-center gap-1.5"><EyeIcon /><span>{article.views}次浏览</span></div><div className="flex items-center gap-1.5"><CommentMiniIcon /><span>{comments.length}条评论</span></div></div></div></div><div className="h-px bg-[#eeeeee]" /><ResourceDetailBody article={article} /></div>
        <div className="mt-3 rounded-[6px] bg-white px-4 py-4"><div className="mb-3 flex items-center justify-between"><div className="text-[17px] font-semibold text-[#222]">评论</div><div className="text-[12px] text-[#999]">{comments.length}条</div></div><div className="space-y-4">{comments.map((comment) => <div key={comment.id} className="border-b border-[#f0f0f0] pb-3 last:border-b-0 last:pb-0"><div className="flex items-center justify-between"><div className="text-[14px] font-semibold text-[#555]">{comment.user}</div><div className="text-[11px] text-[#aaa]">{comment.time}</div></div><div className="mt-2 text-[14px] leading-6 text-[#333]">{comment.text}</div></div>)}</div></div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 border-t border-[#eeeeee] bg-white px-3 pb-3 pt-2"><div className="flex items-center gap-2"><input value={commentText} onChange={(event) => setCommentText(event.target.value)} placeholder="写评论..." className="h-[38px] flex-1 rounded-full bg-[#f5f5f5] px-4 text-[14px] outline-none placeholder:text-[#aaa]" /><button type="button" onClick={handleSubmitComment} className="h-[38px] rounded-full bg-[#d83d10] px-3 text-[13px] font-semibold text-white">发送</button><button type="button" onClick={handleLike} className={`flex h-[38px] min-w-[54px] items-center justify-center gap-1 rounded-full px-2 text-[13px] ${liked ? "bg-[#fff1ec] text-[#d83d10]" : "bg-[#f6f6f6] text-[#666]"}`}><LikeIcon filled={liked} />{likeCount}</button><button type="button" onClick={() => setShareOpen(true)} className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#f6f6f6] text-[#666]"><ShareIcon /></button></div></div>
      {shareOpen ? <ShareSheet onClose={() => setShareOpen(false)} /> : null}
      <HomeIndicator />
    </div>
  );
}

function ResourceDetailBody({ article }: { article: ArticleItem }) {
  if (article.type === "articleImage") return <div className="px-4 pb-5 pt-4">{article.cover ? <img src={article.cover} alt="" className="mb-4 h-[170px] w-full rounded-[6px] object-cover" /> : null}<div className="space-y-4 text-[16px] leading-8 text-[#333]"><p>{article.content}</p><p>各单位要结合工作实际，围绕重点风险、重点岗位和重点环节持续开展专项排查，形成问题清单、整改清单和责任清单。</p><p>对发现的问题隐患要做到即知即改、闭环销号，确保安全管理责任落实到班组、岗位和个人。</p></div></div>;
  if (article.type === "videoOnly") return <div className="px-4 pb-5 pt-4"><VideoPlayerMock article={article} /><div className="rounded-[6px] bg-[#fafafa] px-3 py-3 text-[14px] leading-7 text-[#666]">当前资源为视频内容，可用于播放事故警示、反三违教育、岗位标准化演示等学习资料。</div></div>;
  if (article.type === "videoText") return <div className="px-4 pb-5 pt-4"><VideoPlayerMock article={article} compact /><div className="space-y-4 text-[16px] leading-8 text-[#333]"><p>{article.content}</p><p>学习重点：严格执行作业审批、现场监护、风险辨识和应急处置要求，杜绝违章指挥、违章作业和违反劳动纪律行为。</p></div></div>;
  if (article.type === "file") { const ext = article.fileExt || "pdf"; return <div className="px-4 pb-5 pt-4"><div className="flex items-center gap-4 rounded-[8px] border border-[#eeeeee] bg-[#fafafa] px-4 py-4"><div className={`flex h-[68px] w-[58px] shrink-0 flex-col items-center justify-center rounded-[6px] text-white ${ext === "xls" ? "bg-[#20a162]" : ext === "doc" ? "bg-[#3478f6]" : "bg-[#e5483f]"}`}><FileIcon /><span className="mt-1 text-[11px] font-bold uppercase">{ext}</span></div><div className="min-w-0 flex-1"><div className="line-clamp-2 text-[16px] font-semibold leading-6 text-[#333]">{article.fileName || article.title}</div><div className="mt-2 text-[13px] text-[#999]">文件来源：{article.source}</div></div></div><div className="mt-4 space-y-4 text-[16px] leading-8 text-[#333]"><p>{article.content}</p><p>该文件可用于制度学习、岗位标准化培训、隐患整改跟踪和资料归档。后续可扩展为在线预览、下载、收藏等能力。</p></div></div>; }
  return <div className="px-4 pb-5 pt-4"><div className="space-y-4 text-[16px] leading-8 text-[#333]"><p>{article.content}</p><p>各单位要严格落实安全主体责任，进一步完善安全管理制度，强化风险分级管控和隐患排查治理。</p><p>要把安全自主管理要求落实到日常学习、岗位作业、监查考核和问题整改全过程。</p></div></div>;
}

function ShareSheet({ onClose }: { onClose: () => void }) {
  return <div className="absolute inset-0 z-50 flex items-end bg-black/40" onClick={onClose}><div className="w-full rounded-t-3xl bg-white px-5 pb-6 pt-4" onClick={(event) => event.stopPropagation()}><div className="text-center text-[17px] font-semibold text-[#222]">分享至</div><div className="mt-5 grid grid-cols-3 gap-4 text-center"><button type="button" className="flex flex-col items-center text-[13px] text-[#555]"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#22c55e] text-white"><WechatIcon /></span><span className="mt-2">微信好友</span></button><button type="button" className="flex flex-col items-center text-[13px] text-[#555]"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#10b981] text-white"><MomentsIcon /></span><span className="mt-2">朋友圈</span></button><button type="button" className="flex flex-col items-center text-[13px] text-[#555]"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f59e0b] text-white"><LinkIcon /></span><span className="mt-2">复制链接</span></button></div><button type="button" onClick={onClose} className="mt-6 h-[46px] w-full rounded-full bg-[#f5f5f5] text-[16px] text-[#333]">取消</button></div></div>;
}

function VideoPlayerMock({ article, compact = false }: { article: ArticleItem; compact?: boolean }) {
  return <div className={`relative mb-4 overflow-hidden rounded-[8px] bg-black ${compact ? "h-[178px]" : "h-[190px]"}`}><img src={article.cover} alt="" className="h-full w-full object-cover opacity-85" /><div className="absolute inset-0 flex items-center justify-center"><div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-black/60 text-white"><PlayIcon /></div></div><span className="absolute bottom-2 right-2 rounded bg-black/65 px-2 py-[2px] text-[12px] text-white">{article.duration}</span></div>;
}

function InfoRow({ label, required, isSelect, children }: { label: string; required?: boolean; isSelect?: boolean; children: ReactNode }) {
  return <div className="flex h-[91px] items-center justify-between border-b border-[#dfdfdf] bg-white pl-[16px] pr-[22px]"><div className="text-[18px] font-medium tracking-[0.2px] text-[#222]">{required ? <span className="mr-[2px] text-[#ff2d20]">*</span> : null}{label}</div><div className="flex items-center gap-[10px] text-right text-[16px]">{children}{isSelect ? <ChevronDownIcon /> : null}</div></div>;
}

function TopNav({ title, onBack }: { title: string; onBack?: () => void }) {
  return <div className="bg-[linear-gradient(180deg,#c03a18_0%,#d83d10_100%)] px-[18px] pb-[18px] pt-[22px] text-white"><HeaderStatus /><div className="relative mt-[22px] flex items-center justify-center"><button type="button" onClick={onBack} className="absolute left-0 flex h-[34px] w-[34px] items-center justify-center text-white"><BackIcon /></button><div className="text-[21px] font-bold tracking-[0.3px]">{title}</div><div className="absolute right-0 flex h-[34px] min-w-[92px] items-center justify-center rounded-full bg-white/24 px-3 text-[13px] backdrop-blur-[2px]"><span className="tracking-[2px]">•••</span><span className="mx-3 h-4 w-px bg-white/35" /><span>◎</span></div></div></div>;
}

function HeaderStatus() {
  return <div className="flex items-center justify-between text-[14px] font-medium"><span>9:41</span><div className="flex items-center gap-[4px]"><span className="h-[6px] w-[4px] rounded-full bg-white" /><span className="h-[10px] w-[4px] rounded-full bg-white" /><span className="h-[14px] w-[4px] rounded-full bg-white" /><span className="h-[11px] w-[4px] rounded-full bg-white" /><span className="ml-1">⌁</span><span className="border border-white px-[6px] text-[10px]">▭</span></div></div>;
}

function StatusBar({ time }: { time: string }) {
  return <div className="absolute left-0 right-0 top-8 flex items-center justify-between px-6 text-[15px] font-semibold text-[#111]"><div className="flex h-3.5 items-end gap-[2px]"><span className="h-1.5 w-1 rounded-sm bg-black/90" /><span className="h-2.5 w-1 rounded-sm bg-black/90" /><span className="h-3.5 w-1 rounded-sm bg-black/90" /><span className="h-[11px] w-1 rounded-sm bg-black/90" /></div><div className="text-[16px] tracking-[0.2px]">{time}</div><div className="flex items-center gap-1.5"><span className="text-[15px]">100%</span><div className="relative h-4 w-8 rounded-[4px] border-[1.8px] border-black"><div className="absolute right-[-3px] top-[4px] h-[6px] w-[2px] rounded-r bg-black" /><div className="absolute inset-[1.6px] rounded-[2px] bg-[#f5c46b]" /></div></div></div>;
}

function SearchBox() {
  return <div className="flex h-[44px] items-center rounded-[3px] bg-[#f7f8fa] px-4 text-[#111]"><SearchIcon /><input className="ml-3 flex-1 bg-transparent text-[15px] outline-none placeholder:text-[#bfc4cc]" placeholder="请输入搜索关键词" /></div>;
}

function HomeIndicator() { return <div className="absolute bottom-3 left-1/2 h-[5px] w-[120px] -translate-x-1/2 rounded-full bg-black/80" />; }

function InputRow({ placeholder, icon, type = "text", value, onChange }: { placeholder: string; icon: ReactNode; type?: string; value: string; onChange: (value: string) => void }) {
  return <div className="flex h-[60px] w-full items-center rounded-full bg-[#ececec] px-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"><div className="mr-4 text-[#707070]">{icon}</div><input type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="w-full bg-transparent text-[18px] font-medium text-[#333] outline-none placeholder:text-[18px] placeholder:font-medium placeholder:text-[#9b9b9b]" /></div>;
}

function StudyExamIcon() {
  return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6 3H16L20 7V21H6V3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M16 3V7H20" stroke="currentColor" strokeWidth="2"/><path d="M9 11H15M9 15H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M17 12L21 8" stroke="#b98b21" strokeWidth="2" strokeLinecap="round"/><path d="M20 7L21 8L20 9" stroke="#b98b21" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function StudyPracticeIcon() {
  return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M5 18L17 6L20 9L8 21H5V18Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M15 8L18 11" stroke="currentColor" strokeWidth="2"/><path d="M5 21H15" stroke="#315cff" strokeWidth="2" strokeLinecap="round"/></svg>;
}

function StudyWrongIcon() {
  return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6 3H18V21H6V3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M10 8L14 12M14 8L10 12" stroke="#d71912" strokeWidth="2" strokeLinecap="round"/><path d="M10 16H14" stroke="#d71912" strokeWidth="2" strokeLinecap="round"/></svg>;
}

function EditSquareIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 5C4 4.45 4.45 4 5 4H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M20 13V19C20 19.55 19.55 20 19 20H5C4.45 20 4 19.55 4 19V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M13 14L19.2 7.8C20 7 20 5.8 19.2 5C18.4 4.2 17.2 4.2 16.4 5L10.2 11.2L10 14.2L13 14Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>;
}

function SettingUserIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/><path d="M4 21C4 16.6 7.1 14 12 14C16.9 14 20 16.6 20 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
}

function SettingStarIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 3L14.7 8.6L20.8 9.5L16.4 13.8L17.4 20L12 17.1L6.6 20L7.6 13.8L3.2 9.5L9.3 8.6L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>;
}

function SettingAboutIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M8 8H16M8 12H16M8 16H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
}

function MessageNoticeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5 12L14 7V17L5 12Z" fill="white" />
      <path d="M14 8C17 8.5 19 10 20 12C19 14 17 15.5 14 16" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <path d="M6 13L8 19" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MessageSafeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6 3H18V21H6V3Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
      <path d="M9 8H15M9 12H13" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="16" r="4" fill="#37b982" stroke="white" strokeWidth="2" />
      <path d="M16 13.8V16.3L18 17.4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function HourglassIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6 3H18M6 21H18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M8 4C8 8 11 9 12 12C13 9 16 8 16 4" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M8 20C8 16 11 15 12 12C13 15 16 16 16 20" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}

function CheckSmallIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M3 8L6.2 11.2L13 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg width="25" height="25" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M4 20H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M5 16L6 12L15.5 2.5L19.5 6.5L10 16L5 16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 4L18 8" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function StarIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg width="27" height="27" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 3L14.8 8.8L21.2 9.7L16.6 14.2L17.7 20.5L12 17.5L6.3 20.5L7.4 14.2L2.8 9.7L9.2 8.8L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function PracticeCategoryIcon({ index }: { index: number }) {
  const labels = ["🚜", "🏗️", "⚙️", "🚌", "🌀"];
  return <span className="text-[28px] leading-none">{labels[index]}</span>;
}

function LightningIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M13 2L4 14H11L10 22L20 9H13L13 2Z" fill="currentColor" />
    </svg>
  );
}

function SearchIcon() { return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" /><path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>; }
function CalendarLargeIcon() { return <svg width="72" height="72" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="12" y="15" width="56" height="52" fill="#FFF8D9" stroke="#7B1FA2" strokeWidth="3" /><rect x="12" y="15" width="56" height="12" fill="#FF6D6A" stroke="#7B1FA2" strokeWidth="3" /><path d="M22 8V22M34 8V22M46 8V22M58 8V22" stroke="#2B57C6" strokeWidth="4" strokeLinecap="round" />{Array.from({ length: 24 }).map((_, index) => { const x = 22 + (index % 6) * 7; const y = 35 + Math.floor(index / 6) * 7; return <circle key={index} cx={x} cy={y} r="1.3" fill={index % 3 === 0 ? "#F05A28" : "#7B1FA2"} />; })}<path d="M16 70H64M18 73H62" stroke="#7B1FA2" strokeWidth="2" strokeLinecap="round" /></svg>; }
function UserAvatarIcon() { return <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="16" cy="11" r="6" fill="#FFD0C7" /><path d="M6 29C7.6 22.5 11.2 19.5 16 19.5C20.8 19.5 24.4 22.5 26 29H6Z" fill="#FFFFFF" /><path d="M10 9C11 5.5 14.5 4 18 5C20.5 5.8 22 7.8 22 10.5C19 9 15 9 10 9Z" fill="#2F3A8F" /></svg>; }
function HomeNavIcon() { return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 10.5L12 4L20 10.5V20H15V14H9V20H4V10.5Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" /><path d="M10 20H14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>; }
function BookNavIcon() { return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M5 4H18C19.1 4 20 4.9 20 6V19H7C5.9 19 5 19.9 5 21V4Z" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" /><path d="M7 19H20" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" /><path d="M9 8H15" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" /><path d="M9 12H14" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" /></svg>; }
function HeartNavIcon() { return <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 20C12 20 4 15.4 4 9.5C4 7 6 5 8.5 5C10 5 11.3 5.8 12 7C12.7 5.8 14 5 15.5 5C18 5 20 7 20 9.5C20 15.4 12 20 12 20Z" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" /></svg>; }
function PlayIcon({ small = false }: { small?: boolean }) { return <svg width={small ? "16" : "22"} height={small ? "16" : "22"} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M8 5V19L19 12L8 5Z" fill="currentColor" /></svg>; }
function FileIcon() { return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6 2H14L20 8V22H6V2Z" fill="currentColor" opacity="0.95" /><path d="M14 2V8H20" fill="white" opacity="0.55" /></svg>; }
function SourceIcon() { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 5H20V19H4V5Z" stroke="currentColor" strokeWidth="2" /><path d="M8 9H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M8 13H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>; }
function CalendarIcon() { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M5 4H19V20H5V4Z" stroke="currentColor" strokeWidth="2" /><path d="M8 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M16 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><path d="M5 9H19" stroke="currentColor" strokeWidth="2" /></svg>; }
function EyeIcon() { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M2.5 12C4.5 7.5 7.7 5.5 12 5.5C16.3 5.5 19.5 7.5 21.5 12C19.5 16.5 16.3 18.5 12 18.5C7.7 18.5 4.5 16.5 2.5 12Z" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" /></svg>; }
function CommentMiniIcon() { return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M5 5H19V15H9L5 19V5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>; }
function LikeIcon({ filled = false }: { filled?: boolean }) { return <svg width="17" height="17" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 21C12 21 4 16.2 4 9.8C4 7.1 6.1 5 8.7 5C10.2 5 11.4 5.7 12 6.8C12.6 5.7 13.8 5 15.3 5C17.9 5 20 7.1 20 9.8C20 16.2 12 21 12 21Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>; }
function ShareIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M18 8C19.7 8 21 6.7 21 5C21 3.3 19.7 2 18 2C16.3 2 15 3.3 15 5C15 5.3 15 5.6 15.1 5.9L8.8 9.2C8.3 8.5 7.5 8 6.5 8C4.8 8 3.5 9.3 3.5 11C3.5 12.7 4.8 14 6.5 14C7.5 14 8.3 13.5 8.8 12.8L15.1 16.1C15 16.4 15 16.7 15 17C15 18.7 16.3 20 18 20C19.7 20 21 18.7 21 17C21 15.3 19.7 14 18 14C17 14 16.2 14.5 15.7 15.2L9.4 11.9C9.5 11.6 9.5 11.3 9.5 11C9.5 10.7 9.5 10.4 9.4 10.1L15.7 6.8C16.2 7.5 17 8 18 8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>; }
function WechatIcon() { return <span className="text-[18px] font-bold">微</span>; }
function MomentsIcon() { return <span className="text-[18px] font-bold">圈</span>; }
function LinkIcon() { return <span className="text-[18px] font-bold">链</span>; }
function BackIcon() { return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M15 5L8 12L15 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function CameraIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M8 6L9.5 4H14.5L16 6H19C20.1 6 21 6.9 21 8V18C21 19.1 20.1 20 19 20H5C3.9 20 3 19.1 3 18V8C3 6.9 3.9 6 5 6H8Z" fill="currentColor" /><circle cx="12" cy="13" r="3.4" fill="#6d6d6d" stroke="white" strokeWidth="1.5" /></svg>; }
function ChevronRightWhiteIcon() { return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function ChevronRightIcon() { return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M9 5L16 12L9 19" stroke="#555" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function ChevronDownIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function CheckIcon() { return <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function UserIcon() { return <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" fill="currentColor" /><path d="M4 20C4 16.6863 6.68629 14 10 14H14C17.3137 14 20 16.6863 20 20V21H4V20Z" fill="currentColor" /></svg>; }
function ShieldIcon() { return <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 2L4 6V11C4 16 7.8 19.7 12 22C16.2 19.7 20 16 20 11V6L12 2Z" fill="currentColor" /></svg>; }
function EyeOffIcon() { return <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M3 3L21 21" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" /><path d="M10.58 10.58C10.21 10.95 10 11.46 10 12C10 13.1 10.9 14 12 14C12.54 14 13.05 13.79 13.42 13.42" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" /><path d="M9.88 5.09C10.56 4.96 11.27 4.9 12 4.9C16.5 4.9 20.14 7.4 21.8 12C21.38 13.17 20.79 14.21 20.05 15.12" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" /><path d="M6.23 6.23C4.48 7.38 3.1 9.25 2.2 12C3.86 16.6 7.5 19.1 12 19.1C13.74 19.1 15.37 18.72 16.8 18.01" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
