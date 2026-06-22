markdown_content = """# Meshy AI 运营策略管理工具 PRD (原型开发版 V2)

## 1. 项目概述

本工具旨在为Meshy AI的运营团队提供一个**本地可视化**的后台管理界面，用于自主配置、管理和部署营销策略（如打折促销等）。

- **开发目标**：高保真可交互原型（MVP）。
- **技术限制**：纯前端运行，本地跑通即可（推荐使用React/Vue + TailwindCSS等）。
- **数据存储**：无需后端或云端数据库，数据统一使用浏览器的 `LocalStorage` 进行增删改查。

---

## 2. 页面结构与路由规划

原型包含四个核心视图（请实现清晰的单页应用路由跳转）：

1. **落地页/封面页 (Landing Page)**：应用的默认入口导航页。
2. **策略查询与列表页 (Search & List View)**：用于多条件检索和查看已有策略。
3. **策略配置页 (Create/Edit View)**：用于新建策略（包含表单及时间逻辑校验）。
4. **策略审批页 (Approval View)**：专门用于审核处于“待审批”状态的策略。
5. **策略详情页 (Detail View)**：查看单个策略信息，或进行审批操作。

---

## 3. 功能详细说明

### 3.1 落地页 / 封面页 (Landing Page) - **【新增】**

- **页面定位**：作为用户打开工具后的第一个默认页面，设计需大气、简洁。
- **核心功能**：提供三个主要入口（大卡片/大按钮形式），每个按钮需配备符合整体 Meshy AI 科技风格的精美 Icon。
  1. *`Create a New Strategy`** (创建新策略) -> 点击跳转至【策略配置页】
  2. *`Search for Existing Strategy`** (搜索现有策略) -> 点击跳转至【策略查询与列表页】
  3. *`Approve for a draft strategy`** (审批策略) -> 点击跳转至【策略审批页】

### 3.2 策略查询与列表页 (Search & List View)

- **默认状态**：页面加载时，默认在列表中显示所有状态为“运行中 (Running)”的策略。
- **搜索与筛选区**：包含以下搜索项（输入框或下拉单选/多选）：
  - 标题、策略ID、项目名称、创建人、地区/国家。
  - 状态（Draft, Pending Review, Running, Expired, Canceled strategy）。
  - 面向对象、面向订阅种类、策略形式、开始时间、结束时间、是否需要RSVP。
- **搜索结果展示**：表格形式展示。**注意：**通过新建保存的策略，无论状态是Draft还是Pending Review，只要满足筛选条件，都必须能在列表中查询到。

### 3.3 策略配置页 (Strategy Configuration) - **【重要更新】**

本页为表单填写页，分为多个逻辑模块。**当进入此页面新建策略时，前端无需用户手动填写ID。**

- **模块一：策略细节 (Strategy Details)**
  - 标题 (Title), 细节描述 (Description), 审核人 (Reviewer), 项目名称 (Project Name), 国家 (Country)。
  - **开始时间 (Start Time)** - Datetime Picker。
    - **校验规则**：不能早于当前时间戳 + 2天（即必须提前48小时）。
    - **UI提示**：输入框内或下方必须显示显眼的提示文案：“请至少提前48小时设置活动开始时间”。
  - **结束时间 (End Time)** - Datetime Picker。
    - **校验规则**：必须比所选的“开始时间”晚至少 1 小时。
- **模块二 & 模块三 & 模块四**：同原需求（目标用户、展示设置、活动形式）。
- **底部操作栏 (Action Buttons) - 【更新】**
    点击以下任意按钮，系统需**自动分配生成一个唯一的 Strategy ID**（如 `STR-` 开头的时间戳或随机数），并存入 LocalStorage。
  - *`Save as draft` (保存为草稿)**：保存数据，并将该策略的 `status` 设为 `"Draft"`。保存后跳转至【策略查询与列表页】，新策略需出现在列表中。
  - *`Submit` (提交)**：保存数据，并将该策略的 `status` 设为 `"Pending Review"`。保存后跳转至【策略查询与列表页】，新策略需出现在列表中。

### 3.4 策略审批页 (Approve Strategy View) - **【新增】**

- **列表展示**：这是一个专门的列表视图，**仅显示** LocalStorage 中状态为 `"Pending Review"` 的策略。
- **交互**：点击列表中的任意策略，跳转进入【策略详情页 (Detail View)】。

### 3.5 策略详情页 (Detail View) - **【更新】**

- **基础功能**：平铺展示该策略相关的所有字段信息，全页只读（Read-only）。
- **审批交互逻辑**：
     *如果当前查看的策略状态是* `"Pending Review"`**，页面**最下方必须出现**两个审批操作按钮：
  ```
    1.  *`Approve`**：点击后，更新 LocalStorage 中该策略的 `status` 为 `"Running"`，并提示成功，返回审批列表。

    2.  *`Deny`**：点击后，更新 LocalStorage 中该策略的 `status` 为 `"Canceled strategy"`，并提示已拒绝，返回审批列表。
  ```
  - 如果状态不是 Pending Review，则只显示普通的“返回 (Back)”按钮。

---

## 4. 本地数据结构设计 (Data Schema)

为了让AI更准确地编写代码，请使用以下JSON结构作为LocalStorage的存储模型 `meshy_strategies`)：

```json { "id": "STR-12345", "title": "Summer Pro Sale", "description": "50% off for new Pro users during summer.", "reviewer": "Alice", "projectName": "Summer Campaign 2026", "country": "US", "startTime": "2026-06-01T00:00:00Z", "endTime": "2026-06-30T23:59:59Z", "status": "Running", "creator": "Bob", "targetAudience": "Individual", "subscriptionType": ["Free", "Pro"], "requireRSVP": false, "showOnAccountPage": true, "displayTitle": "Upgrade to Pro Now!", "displayMessage": "Enjoy 50% off for the first month.", "url": "[[https://meshy.ai/pricing](https://meshy.ai/pricing)](https://meshy.ai/pricing](https://meshy.ai/pricing))", "activityForm": { "type": "Discount", "cycle": "Monthly", "discountValue": 50 } }
```json
{
  "id": "STR-1718900001",  // 系统自动生成
  "title": "Summer Pro Sale",
  "description": "50% off for new Pro users during summer.",
  "reviewer": "Alice",
  "projectName": "Summer Campaign 2026",
  "country": "US",
  "startTime": "2026-06-25T00:00:00Z", // 必须晚于创建时间48小时
  "endTime": "2026-06-30T23:59:59Z",   // 必须晚于startTime至少1小时
  "status": "Draft", // 状态枚举: Draft, Pending Review, Running, Expired, Canceled strategy
  "creator": "Bob",
  
  "targetAudience": "Individual",
  "subscriptionType": ["Free", "Pro"],
  
  "requireRSVP": false,
  "showOnAccountPage": true,
  "displayTitle": "Upgrade to Pro Now!",
  "displayMessage": "Enjoy 50% off for the first month.",
  "url": "[https://meshy.ai/pricing](https://meshy.ai/pricing)",
  
  "activityForm": {
    "type": "Discount",
    "cycle": "Monthly",
    "discountValue": 50
  }
}
```

