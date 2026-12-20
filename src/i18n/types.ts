export interface UIStrings {
  nav: {
    home: string;
    posts: string;
    tags: string;
    about: string;
    archives: string;
    search: string;
    videos?: string;
    gallery?: string;
    courses?: string;
    contact?: string;
    privacy?: string;
    terms?: string;
    advertise?: string;
    author?: string;
  };
  post: {
    publishedAt: string;
    updatedAt: string;
    sharePostIntro: string;
    sharePostOn: string;
    sharePostViaEmail: string;
    tagLabel: string;
    backToTop: string;
    /** Optional until v8, so older locale files still type-check. */
    tableOfContents?: string;
    goBack: string;
    editPage: string;
    previousPost: string;
    nextPost: string;
    readMore?: string;
    copyCode?: string;
    copiedCode?: string;
    zoomImage?: string;
    zoomImageWithAlt?: string;
    imagePreview?: string;
    imagePreviewWithAlt?: string;
    closeImagePreview?: string;
  };
  pagination: {
    prev: string;
    next: string;
    page: string;
    navLabel?: string;
  };
  home: {
    socialLinks: string;
    featured: string;
    recentPosts: string;
    allPosts: string;
    rssFeed?: string;
    latestVideos?: string;
    allVideos?: string;
    courseCta?: string;
    fullBio?: string;
  };
  footer: {
    copyright: string;
    allRightsReserved: string;
  };
  pages: {
    tagTitle: string;
    tagDesc: string;

    tagsTitle: string;
    tagsDesc: string;

    postsTitle: string;
    postsDesc: string;

    archivesTitle: string;
    archivesDesc: string;

    searchTitle: string;
    searchDesc: string;

    aboutTitle?: string;
    aboutDesc?: string;

    authorTitle?: string;
    authorDesc?: string;

    videosTitle?: string;
    videosDesc?: string;

    galleryTitle?: string;
    galleryDesc?: string;

    coursesTitle?: string;
    coursesDesc?: string;

    contactTitle?: string;
    contactDesc?: string;

    privacyTitle?: string;
    privacyDesc?: string;

    termsTitle?: string;
    termsDesc?: string;

    advertiseTitle?: string;
    advertiseDesc?: string;
  };
  a11y: {
    skipToContent: string;
    /** Optional until v8, so older locale files still type-check. */
    skipTableOfContents?: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    searchPlaceholder: string;
    noResults: string;
    goToPreviousPage: string;
    goToNextPage: string;
    breadcrumb?: string;
  };
  notFound: {
    title: string;
    message: string;
    goHome: string;
  };
}
