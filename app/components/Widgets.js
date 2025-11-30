'use client';

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { HiTrendingUp } from "react-icons/hi";
import { useState, useEffect } from "react";

const Widgets = () => {
  const [searchFocused, setSearchFocused] = useState(false);
  const [trendingTopics, setTrendingTopics] = useState([]);

  useEffect(() => {
    fetchTrending();
  }, []);

  const fetchTrending = async () => {
    try {
      const response = await fetch('/api/trending');
      if (response.ok) {
        const data = await response.json();
        setTrendingTopics(data.topics || []);
      }
    } catch (error) {
      console.error('Error fetching trending topics:', error);
    } finally {
      // Always ensure we have fallback data
      if (trendingTopics.length === 0) {
        setTrendingTopics([
          { 
            category: 'Sports', 
            title: 'Barcelona Comeback Victory Tops La Liga on 126th Anniversary',
            time: '3 hours ago',
            posts: '83.1K',
            images: ['https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=100&h=100&fit=crop']
          },
          { 
            category: 'Sports', 
            title: 'Piastri Dominates Qatar Sprint and Takes Grand Prix Pole',
            time: '16 hours ago',
            posts: '64.3K',
            images: ['https://images.unsplash.com/photo-1551958219-acbc608c6377?w=100&h=100&fit=crop']
          },
          { 
            category: 'Entertainment', 
            title: 'Stray Kids Win Album of the Year Daesang at 2025 MAMA Awards',
            time: '4 hours ago',
            posts: '94.7K',
            images: ['https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=100&h=100&fit=crop']
          },
          { 
            category: 'Technology', 
            title: 'Next.js 16 Released with Major Performance Updates',
            time: '2 hours ago',
            posts: '45.2K',
            images: ['https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&h=100&fit=crop']
          },
          { 
            category: 'Business', 
            title: 'Apple Announces Revolutionary AI Features',
            time: '12 hours ago',
            posts: '89.5K',
            images: ['https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=100&h=100&fit=crop']
          },
        ]);
      }
    }
  };

  const whoToFollow = [
    { name: 'Nature Photography', username: 'naturepics', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&h=200&fit=crop' },
    { name: 'Botanical Garden', username: 'botanicalgarden', image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=200&h=200&fit=crop' },
    { name: 'Flower Lovers', username: 'flowerlovers', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=200&h=200&fit=crop' },
    { name: 'Wildflower Daily', username: 'wildflowerdaily', image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=200&h=200&fit=crop' },
    { name: 'Garden Inspiration', username: 'gardeninspo', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop' },
  ];

  return (
    <div className="flex flex-col p-4 w-full xl:w-[300px]">
      <div className="w-full xl:w-[250px] space-y-4">
        {/* Search bar */}
        <div className={`bg-gray-100 transition-all duration-200 p-3 rounded-full flex items-center ${
          searchFocused ? 'bg-white border-2 border-[#1d9bf0]' : 'hover:bg-gray-200'
        }`}>
          <MagnifyingGlassIcon className={`h-5 w-5 transition-colors ${
            searchFocused ? 'text-[#1d9bf0]' : 'text-gray-500'
          }`}/>
          <input
            type="text"
            placeholder="Search Twitter"
            aria-label="Search Twitter"
            className="bg-transparent outline-none ml-2 w-full placeholder-gray-500"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>

        {/* Today's News section */}
        <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
          <div className="px-4 py-3 flex items-center justify-between bg-[#1d9bf0] text-white">
            <h2 className="text-xl font-bold">Today's News</h2>
            <button className="hover:bg-white/20 p-2 rounded-full transition-all">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
          </div>
          
          {/* News cards */}
          <div>
            {trendingTopics.slice(0, 3).map((item, index) => (
              <div 
                key={index} 
                className="hover:bg-gray-100 transition-colors duration-150 px-4 py-3 cursor-pointer bg-[#1d9bf0] text-white border-b border-white/20 last:border-0"
              >
                <h3 className="font-bold text-[15px] leading-tight mb-2">
                  {item.title || item.hashtag}
                </h3>
                <div className="flex items-center gap-2 mb-1">
                  {item.images && item.images.length > 0 && (
                    <div className="flex -space-x-2">
                      {item.images.slice(0, 3).map((img, idx) => (
                        <img 
                          key={idx}
                          src={img}
                          alt=""
                          className="w-6 h-6 rounded-full border-2 border-white"
                        />
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <span>{item.time || '2h ago'}</span>
                  <span>·</span>
                  <span>{item.category}</span>
                  <span>·</span>
                  <span>{item.posts || item.tweets} posts</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trending section */}
        <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
          <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
            <h2 className="text-xl font-bold">What's happening</h2>
            <button className="text-gray-700 hover:bg-gray-200 p-2 rounded-full transition-all">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
          </div>
          
          {/* News items */}
          <div>
            {trendingTopics.map((item, index) => (
              <div 
                key={index} 
                className="hover:bg-gray-100 transition-colors duration-150 px-4 py-3 cursor-pointer border-b border-gray-100 last:border-0"
              >
                <div className="flex justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-[15px] leading-tight mb-2 line-clamp-2">
                      {item.title || item.hashtag}
                    </h3>
                    <div className="flex items-center gap-2 mb-1">
                      {item.images && item.images.length > 0 && (
                        <div className="flex -space-x-2">
                          {item.images.slice(0, 3).map((img, idx) => (
                            <img 
                              key={idx}
                              src={img}
                              alt=""
                              className="w-5 h-5 rounded-full border-2 border-white"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <span>{item.time || '2h ago'}</span>
                      <span>·</span>
                      <span>{item.category}</span>
                      <span>·</span>
                      <span>{item.posts || item.tweets} posts</span>
                    </div>
                  </div>
                  {item.images && item.images.length > 0 && (
                    <img 
                      src={item.images[0]}
                      alt=""
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Show more link */}
          <div className="px-4 py-3 hover:bg-gray-100 transition-colors duration-150 cursor-pointer">
            <span className="text-[#1d9bf0] text-[15px]">Show more</span>
          </div>
        </div>

        {/* Who to follow section */}
        <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
          <h2 className="text-xl font-bold px-4 py-3">Who to follow</h2>
          
          <div>
            {whoToFollow.map((user, index) => (
              <div 
                key={index} 
                className="hover:bg-gray-100 transition-colors duration-150 px-4 py-3 flex items-center justify-between border-b border-gray-100 last:border-0"
              >
                <div className="flex items-center space-x-3">
                  <img 
                    src={user.image} 
                    alt={user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-bold text-[15px] hover:underline cursor-pointer">
                      {user.name}
                    </p>
                    <p className="text-gray-500 text-[15px]">@{user.username}</p>
                  </div>
                </div>
                <button className="bg-black hover:bg-gray-800 text-white font-bold px-4 py-1.5 rounded-full text-sm transition-colors">
                  Follow
                </button>
              </div>
            ))}
          </div>

          <div className="px-4 py-3 hover:bg-gray-100 transition-colors duration-150 cursor-pointer">
            <span className="text-[#1d9bf0] text-[15px]">Show more</span>
          </div>
        </div>

        {/* Footer links */}
        <div className="px-4 py-2">
          <div className="flex flex-wrap gap-2 text-xs text-gray-500">
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Cookie Policy</a>
            <a href="#" className="hover:underline">Accessibility</a>
            <a href="#" className="hover:underline">Ads info</a>
            <a href="#" className="hover:underline">More...</a>
          </div>
          <p className="text-xs text-gray-500 mt-2">© 2025 Twitter Clone</p>
        </div>
      </div>
    </div>
  );
};

export default Widgets;