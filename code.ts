// Show the plugin UI
figma.showUI(__html__, { width: 320, height: 200 });

// Handle messages from the UI
figma.ui.onmessage = async (msg) => {
  if (msg.type === 'create-page') {
    const pageName = msg.pageName || 'New Page';

    // Create a new page
    const newPage = figma.createPage();
    newPage.name = pageName;

    // Switch to the new page
    figma.currentPage = newPage;

    // Send success message to UI
    figma.ui.postMessage({
      type: 'page-created',
      pageName: newPage.name
    });
  }

  if (msg.type === 'cancel') {
    figma.closePlugin();
  }
};
