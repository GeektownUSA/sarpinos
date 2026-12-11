'use client';
import React, { useState, useEffect, useCallback } from 'react';
import SpecialsCard from './SpecialsCard';
import SortSpecials from './SortSpecials';
import { filterActiveSpecials, FEATURED_CATEGORY } from '@/app/lib/specials';

// This component is used to include the SortSpecials component that sorts post by category
const SpecialsList = ({ posts: serverPosts, postType, categoryTitle, filterPostsBy }) => {
  // The server already filtered by date; re-check in the browser so a special
  // that ended since this page was cached disappears right away.
  const [posts, setPosts] = useState(serverPosts || []);
  useEffect(() => {
    setPosts(filterActiveSpecials(serverPosts));
  }, [serverPosts]);

  const [loading, setLoading] = useState(true);
  const [filteredPosts, setFilteredPosts] = useState(posts || []);
  const [categories, setCategories] = useState([]); // New state for categories
  const [selectedCategory, setSelectedCategory] = useState('All Specials');


  useEffect(() => {
    setLoading(true);
    if (posts) {
      setFilteredPosts(posts);
      setLoading(false);
    }
  }, [posts]);

  useEffect(() => {
    // Extract unique categories from posts. "Featured Specials" is the homepage
    // flag, not a menu category, so it isn't offered as a filter.
    const uniqueCategories = Array.from(new Set(posts.flatMap(post => post.acf.menu_category || [])))
      .filter(category => category !== FEATURED_CATEGORY && category !== 'Uncategorized');
    setCategories(uniqueCategories.map(category => ({ name: category, id: category })));
  }, [posts]);

  useEffect(() => {
    setLoading(true);
    // Filter posts based on selected category
    const filtered = selectedCategory === `All Specials`
      ? posts
      : posts.filter(post => post.acf.menu_category?.includes(selectedCategory));

    setFilteredPosts(filtered);
    setLoading(false);
  }, [selectedCategory, posts, postType]);

  return (
    <>
      {/* Filters only help when specials span at least two categories */}
      {categories.length > 1 && <SortSpecials
        selectionTitle={categoryTitle}
        postType={postType}
        selectedCategory={selectedCategory}
        categories={categories}
        onCategorySelect={setSelectedCategory}
      />}
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="responsive-equal-height-container fade-in" style={{ gridGap: '0' }}>
          {filteredPosts.map((post, index) => {
            return (
              <SpecialsCard
                key={index}
                post={post}
                acfTitle={post.acf.title_of_special}
                postTitle={post.title.rendered}
                postContent={post.content?.rendered}
                category={post.acf.menu_category}
              />
            )
          })}
        </div>
      )}
    </>
  );
};

export default SpecialsList;