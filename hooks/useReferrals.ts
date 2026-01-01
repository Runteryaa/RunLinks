import { useState, useEffect } from 'react';
import { ReferralApp, Deal, getReferralApps, getAllCategories, searchReferralApps, filterByCategory } from '../services/referralService';

export const useReferrals = () => {
  const [apps, setApps] = useState<ReferralApp[]>([]);
  const [filteredApps, setFilteredApps] = useState<ReferralApp[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedApp, setSelectedApp] = useState<ReferralApp | null>(null);
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);

  useEffect(() => {
    const allApps = getReferralApps();
    const allCategories = ['All', ...getAllCategories()];
    setApps(allApps);
    setFilteredApps(allApps);
    setCategories(allCategories);
  }, []);

  useEffect(() => {
    let result = apps;

    if (searchQuery) {
      result = searchReferralApps(searchQuery);
    }

    if (selectedCategory !== 'All') {
      result = filterByCategory(selectedCategory);
    }

    if (searchQuery && selectedCategory !== 'All') {
      result = searchReferralApps(searchQuery).filter(app =>
        app.tags.includes(selectedCategory)
      );
    }

    setFilteredApps(result);
  }, [searchQuery, selectedCategory, apps]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
  };

  const openAppDeals = (app: ReferralApp) => {
    setSelectedApp(app);
  };

  const closeAppDeals = () => {
    setSelectedApp(null);
  };

  const openDealDetails = (deal: Deal) => {
    setSelectedDeal(deal);
  };

  const closeDealDetails = () => {
    setSelectedDeal(null);
  };

  const toggleDealUsed = (dealId: string) => {
    setApps(prevApps => 
      prevApps.map(app => ({
        ...app,
        deals: app.deals.map(deal => 
          deal.id === dealId ? { ...deal, used: !deal.used } : deal
        ),
      }))
    );
    
    // Update selectedApp immediately for instant UI update
    setSelectedApp(prevApp => {
      if (!prevApp) return null;
      return {
        ...prevApp,
        deals: prevApp.deals.map(deal => 
          deal.id === dealId ? { ...deal, used: !deal.used } : deal
        ),
      };
    });
    
    // Update selectedDeal immediately for instant UI update
    setSelectedDeal(prevDeal => {
      if (!prevDeal || prevDeal.id !== dealId) return prevDeal;
      return { ...prevDeal, used: !prevDeal.used };
    });
  };

  return {
    apps: filteredApps,
    categories,
    selectedCategory,
    searchQuery,
    selectedApp,
    selectedDeal,
    handleSearch,
    handleCategorySelect,
    openAppDeals,
    closeAppDeals,
    openDealDetails,
    closeDealDetails,
    toggleDealUsed,
  };
};
