import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getCollection('blog');
  const sortedPosts = posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return rss({
    title: '文森遊戲｜遊戲攻略 × AI應用 × 資訊分享',
    description: '黃昇瑞 Vincent 的個人網站，分享遊戲產業觀察、攻略心得、AI 工具實測與自動化工作流。',
    site: context.site ?? 'https://vincent2077.com',
    items: sortedPosts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      categories: post.data.tags,
    })),
    customData: '<language>zh-TW</language>',
  });
}
