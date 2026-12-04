let activePageTabId: string | null = null;

export const setActivePageTabId = (tabId: string | null) => {
  activePageTabId = tabId;
};

export const getActivePageTabId = () => activePageTabId;
