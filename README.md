# Daisy Portfolio (Next.js + Tailwind + Framer Motion)

這個專案包含：
- Sticky 導覽列
- Hero 進場淡入/位移動畫（Framer Motion）
- **Carousel 自動播放**、**滑鼠懸停暫停**、左右箭頭、下方圓點
- 作品分頁（Web / Software）
- **集中式資料檔** `data/projects.ts`（標題、標籤、連結、封面圖統一維護）

## 快速開始
```bash
npm i
npm run dev
# http://localhost:3000
```

## 修改內容
- 作品資料：`data/projects.ts`
- 圖片：替換 `/public/images/*.svg` 為你的截圖
- Hero 文案：`components/Hero.tsx`
- 履歷連結：`components/Navbar.tsx`

## 注意
- 為了避免 ESLint peer 衝突，使用 `eslint@8.57.0` 搭配 `eslint-config-next@14.2.5`。
- 如需升級 Next 15，可同步升級 `eslint` 與 `eslint-config-next`。
