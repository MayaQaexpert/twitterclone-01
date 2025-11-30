import { NextResponse } from 'next/server';
import connectDB from '../../../lib/mongodb';
import Tweet from '../../../models/Tweet';

// GET trending topics based on hashtags in tweets
export async function GET(request) {
  try {
    await connectDB();

    // Get all tweets and extract hashtags
    const tweets = await Tweet.find({ isReply: false })
      .select('body createdAt')
      .limit(500);

    // Extract and count hashtags
    const hashtagCount = {};
    const hashtagCategories = {};

    tweets.forEach(tweet => {
      const hashtags = tweet.body.match(/#\w+/g) || [];
      hashtags.forEach(tag => {
        const cleanTag = tag.toLowerCase();
        hashtagCount[cleanTag] = (hashtagCount[cleanTag] || 0) + 1;
        
        // Assign categories based on hashtag content
        if (!hashtagCategories[cleanTag]) {
          if (cleanTag.includes('tech') || cleanTag.includes('dev') || cleanTag.includes('code')) {
            hashtagCategories[cleanTag] = 'Technology';
          } else if (cleanTag.includes('ai') || cleanTag.includes('ml')) {
            hashtagCategories[cleanTag] = 'Tech News';
          } else if (cleanTag.includes('react') || cleanTag.includes('javascript') || cleanTag.includes('typescript')) {
            hashtagCategories[cleanTag] = 'Programming';
          } else if (cleanTag.includes('nature') || cleanTag.includes('photo')) {
            hashtagCategories[cleanTag] = 'Photography';
          } else if (cleanTag.includes('design') || cleanTag.includes('ui') || cleanTag.includes('ux')) {
            hashtagCategories[cleanTag] = 'Design';
          } else {
            hashtagCategories[cleanTag] = 'Trending';
          }
        }
      });
    });

    // Sort by count and get top trending
    const trending = Object.entries(hashtagCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([hashtag, count]) => ({
        category: hashtagCategories[hashtag] || 'Trending',
        hashtag: hashtag.charAt(0).toUpperCase() + hashtag.slice(1),
        tweets: count > 1000 ? `${(count / 1000).toFixed(1)}K` : count.toString(),
      }));

    // If no hashtags found, return default trending topics
    if (trending.length === 0) {
      return NextResponse.json({
        topics: [
          { category: 'Technology', hashtag: '#NextJS', tweets: '125K' },
          { category: 'Programming', hashtag: '#ReactJS', tweets: '456K' },
          { category: 'Tech News', hashtag: '#AI', tweets: '1.2M' },
          { category: 'Design', hashtag: '#WebDesign', tweets: '340K' },
          { category: 'Development', hashtag: '#JavaScript', tweets: '890K' },
        ]
      }, { status: 200 });
    }

    return NextResponse.json({ topics: trending }, { status: 200 });
  } catch (error) {
    console.error('Error fetching trending topics:', error);
    return NextResponse.json(
      { 
        topics: [
          { category: 'Technology', hashtag: '#NextJS', tweets: '125K' },
          { category: 'Programming', hashtag: '#ReactJS', tweets: '456K' },
          { category: 'Tech News', hashtag: '#AI', tweets: '1.2M' },
          { category: 'Design', hashtag: '#WebDesign', tweets: '340K' },
          { category: 'Development', hashtag: '#JavaScript', tweets: '890K' },
        ]
      },
      { status: 200 }
    );
  }
}
