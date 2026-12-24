import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

// 自動於每次建置時產生符合 llms.txt 規範的 AI 導覽索引檔
export async function GET(context: APIContext) {
  const siteOrigin = (context.site ?? new URL('https://vincent2077.com')).origin;

  const posts = await getCollection('blog');
  const sortedPosts = posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const games = await getCollection('games');
  const sortedGames = games.sort(
    (a, b) => b.data.playDate.valueOf() - a.data.playDate.valueOf()
  );

  const formatDate = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

  const lines: string[] = [
    '# 文森遊戲（Vincent Game）',
    '',
    '> 黃昇瑞（Vincent）的個人網站與遊戲評論部落格，專注於電玩遊戲產業觀察、深度觀點分析、真實遊玩心得，以及 AI 工具應用與自動化實測分享。',
    '',
    '- 站長：黃昇瑞 Vincent（文森遊戲）',
    `- 官方網站：${siteOrigin}/`,
    '- YouTube 頻道：https://www.youtube.com/@VincentGame',
    '- 語言：繁體中文（台灣，zh-TW）',
    '',
    '## 核心頁面',
    '',
    `- [首頁](${siteOrigin}/): 最新遊戲觀察文章與創作領域總覽`,
    `- [關於我](${siteOrigin}/about/): 站長背景、創作初衷與運行中的項目`,
    `- [部落格文章總覽](${siteOrigin}/blog/): 所有遊戲產業分析、攻略與 AI 實測文章`,
    `- [最近在玩](${siteOrigin}/games/): 近期實機遊玩紀錄、平台與真實短評`,
    `- [RSS 訂閱](${siteOrigin}/rss.xml): 部落格最新文章 RSS Feed`,
    '',
    '## 部落格文章',
    '',
    ...sortedPosts.map((post) => {
      const url = `${siteOrigin}/blog/${post.id}/`;
      const dateStr = formatDate(post.data.pubDate);
      return `- [${post.data.title}](${url}) (${dateStr}): ${post.data.description}`;
    }),
  ];

  if (sortedGames.length > 0) {
    lines.push('', '## 最近在玩（遊戲實測短評）', '');
    for (const game of sortedGames) {
      const statusLabel = game.data.status === 'completed' ? '已通關' : '遊玩中';
      const ratingLabel = game.data.rating !== undefined ? `｜評分 ${game.data.rating}/5` : '';
      lines.push(
        `- ${game.data.title}（${game.data.platform}｜${statusLabel}${ratingLabel}）：${game.data.review}`
      );
    }
  }

  lines.push('');

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
