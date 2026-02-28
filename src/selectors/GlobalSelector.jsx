import { createSelector } from "@reduxjs/toolkit";

const productSelector = (state) => state.products;

export const allProductSelector = createSelector(
  [productSelector],
  (productState) => productState.data,
);
export const selectProductById = (id) => (state) =>
  state.products.data?.find((item) => item.id === Number(id));

export const selectUniqueCategory = createSelector(
  [allProductSelector],
  (products = []) => {
    const categoryMap = new Map();

    products.forEach((product) => {
      if (product?.category && !categoryMap.has(product.category)) {
        categoryMap.set(product.category, {
          name: product.category,
          thumbnail: product.thumbnail,
        });
      }
    });

    return Array.from(categoryMap.values());
  },
);

export const selectProductsByCategory = (categoryName) =>
  createSelector([allProductSelector], (products) =>
    products.filter(
      (item) => item.category?.toLowerCase() === categoryName.toLowerCase(),
    ),
  );

export const selectFeaturedProducts = createSelector(
  [allProductSelector],
  (products = []) => {
    const categoryCount = {};
    const featured = [];

    products.forEach((product) => {
      const category = product.category;
      if (!category) return;

      if (!categoryCount[category]) {
        categoryCount[category] = 0;
      }

      if (categoryCount[category] < 2) {
        featured.push(product);
        categoryCount[category]++;
      }
    });

    return featured;
  },
);

export const selectFilteredProducts = createSelector(
  [
    allProductSelector,
    (state) => state.products.searchText,
    (_, filters) => filters,
  ],
  (products = [], searchText, filters) => {
    const { urlCategory, selectedCategory, selectedPrice, selectedRating } =
      filters;

    let filtered = products;

    const activeCategories =
      selectedCategory.length > 0
        ? selectedCategory
        : urlCategory
          ? [urlCategory]
          : [];

    if (activeCategories.length > 0) {
      filtered = filtered.filter((p) => activeCategories.includes(p.category));
    }

    if (selectedPrice.length > 0) {
      filtered = filtered.filter((item) => {
        return selectedPrice.some((priceRange) => {
          switch (priceRange) {
            case "under100":
              return item.price < 100;
            case "100-500":
              return item.price >= 100 && item.price <= 500;
            case "500-1000":
              return item.price > 500 && item.price <= 1000;
            case "above1000":
              return item.price > 1000;
            default:
              return false;
          }
        });
      });
    }

    if (selectedRating.length > 0) {
      filtered = filtered.filter((item) => {
        const rate = item?.rating ?? 0;
        return selectedRating.some((minRating) => {
          if (minRating === 4) return rate >= 4;
          if (minRating === 3) return rate >= 3 && rate < 4;
          if (minRating === 1) return rate >= 1 && rate < 3;
          return false;
        });
      });
    }

    if (searchText && searchText.trim() !== "") {
      filtered = filtered.filter(
        (item) =>
          item.title?.toLowerCase().includes(searchText.toLowerCase()) ||
          item.category?.toLowerCase().includes(searchText.toLowerCase()),
      );
    }

    return filtered;
  },
);
