/**
 * Handles the page switching logic
 * @param {string} pageId - The ID of the section to display
 */
function showPage(pageId) {
    // 1. Get all page sections and hide them
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // 2. Show the selected page
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
    }

    // 3. Update the Navigation link styles
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.classList.remove('active-link');
    });

    // Add active class to the clicked link
    // We find the link that has the matching onclick attribute
    const clickedLink = document.querySelector(`a[onclick="showPage('${pageId}')"]`);
    if (clickedLink) {
        clickedLink.classList.add('active-link');
    }

    // 4. Scroll to top of content
    window.scrollTo(0, 0);
}