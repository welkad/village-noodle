// static/cooknook/index.js

// =============================
//       --- UTILITIES ---
// =============================

// CSRF token fetching function
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.startsWith(name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}
// Global CSRF token, fetched once on load
const csrftoken = getCookie('csrftoken');

// ===================================
//       --- FOLLOW/UNFOLLOW ---
// ===================================

// Helper function to update FOLLOW-UNFOLLOW button
function updateFollowButtonUI(buttonElement) {
    if (!buttonElement) return;  // Safety check
    // Get status
    const isFollowing = buttonElement.getAttribute('data-following') === 'true';
    // Update text
    buttonElement.textContent = isFollowing ? 'Unfollow' : 'Follow';
    // Update Bootstrap classes
    buttonElement.classList.remove('btn-primary', 'btn-secondary');
    // Change style of button based on status
    buttonElement.classList.add(isFollowing ? 'btn-secondary' : 'btn-primary');
}

// Handle click event and AJAX request
async function handleFollowToggle(e) {
    const clickedElement = e.target.closest('#follow-toggle-btn');
    if (!clickedElement) return;    // Safety check

    const username = clickedElement.getAttribute('data-username');
    const followersCountElement = document.getElementById('followers-count');

    // Prevent double-clicks
    clickedElement.disabled = true;

    // Determine the action and API endpoint
    const apiUrl = `/api/follow/${username}/`;

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'X-CSRFToken': csrftoken,
                'Content-Type': 'application/json',
                'X-Requested-With': 'XMLHttpRequest'  // AJAX request
            },
            body: JSON.stringify({})
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || `HTTP error! Status: ${response.status}` )
        }

        const data = await response.json();

        // Update the follower count
        if (data.followers_count !== undefined && followersCountElement) {
            followersCountElement.textContent = data.followers_count;
        }

        // Update data-attribute based on response status
        clickedElement.setAttribute('data-following', data.is_following ? 'true' : 'false');

        // Update button text and style using helper function
        updateFollowButtonUI(clickedElement);

        console.log(`Follow status changed. Following: ${data.is_following}`);
    } catch (error) {
        console.error('Follow/Unfollow action failed: ', error.message);
        alert(`Action failed: ${error.message}`);
    } finally {
        clickedElement.disabled = false;  // Always re-enable button
    }
}

// Replaces initializeFollowButton()
function setupFollowDelegation() {
    // Set inital button state
    const initialBtn = document.getElementById('follow-toggle-btn');
    if (initialBtn) {
        updateFollowButtonUI(initialBtn);
    }

    document.body.addEventListener('click', function(e) {
        // Look for the specific button class
        const btn = e.target.closest('#follow-toggle-btn');
        if (btn) {
            handleFollowToggle(e);
        }
    });
}

// =================================
//       --- LIKE / UNLIKE ---
// =================================

function setupLikeDelegation() {
    document.body.addEventListener('click', async function(e) {
        // Find the button or its icon child
        const btn = e.target.closest('.like-btn');
        if (!btn) return;  // Safety check

        const recipeId = btn.getAttribute('data-recipe-id');
        const icon = btn.querySelector('i');
        const countSpan = document.getElementById(`like-count-${recipeId}`);

        // Avoid double-clicks
        btn.disabled = true;

        try {
            const response = await fetch(`/api/like/${recipeId}/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': csrftoken,
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: JSON.stringify({}) // Empty body
            });

            if (!response.ok) {
                const errorData = await response.json();

                if (errorData.message === 'Cannot like own recipe.') {
                    console.log('User tried to like their own recipe; blocked by server.');
                    return;  // Exit quietly
                }
                console.error('Server Response:', errorData);
                throw new Error('Failed to toggle like.');
            }

            const data = await response.json();

            // Update data-attribute
            btn.setAttribute('data-is-liked', data.is_liked ? 'true' : 'false');

            // Update title-attribute
            const newTitle = data.is_liked ? 'Unlike this recipe' : 'Like this recipe';
            btn.setAttribute('title', newTitle)

            // Update Bootstrap "bubble" text immediately
            const instance = bootstrap.Tooltip.getInstance(btn);
            if (instance) {
                instance.setContent({ '.tooltip-inner': newTitle });
            }

            // Update heart icon
            if (data.is_liked) {
                icon.classList.replace('bi-heart', 'bi-heart-fill');
            } else {
                icon.classList.replace('bi-heart-fill', 'bi-heart');
            }

            // Update the count
            if (countSpan) {
                countSpan.textContent = data.like_count;
            }

        } catch (error) {
            console.error('Error', error);
        } finally {
            btn.disabled = false;
        }
    });
}

// ================================
//       --- SHARE BUTTON ---
// ================================

function shareRecipe(title, relativeUrl) {
    const fulllUrl = new URL(relativeUrl, window.location.origin).href;
    const shareText = "Check out this delicious recipe from The Cook's Nook!";

    if (navigator.share) {
        navigator.share({
            title: title,
            text: shareText,
            url: fullUrl
        })
        .then(() => console.log('Successful share'))
        .catch((error) => {
            // Ignore error if user simply closed sharing window
            if (error.name !== 'AbortError') {
                console.log('Error sharing', error)
            }
        });
    } else {
        // Fallback for desktop browsers that don't support native share
        alert("Link copied to clipboard: " + fullUrl);
    }
}

// =================================
//       --- SIDEBAR LOGIC ---
// =================================

// Define the breakpoint
const DESKTOP_BREAKPOINT = 767;
let isMobileView = window.innerWidth <= DESKTOP_BREAKPOINT;

// Check state and fix the  jump
function handleResizeStateFix() {
    const newIsMobileView = window.innerWidth <= DESKTOP_BREAKPOINT;

    // Only proceed if the view state has changed
    if (isMobileView && !newIsMobileView) {
        const sidebar = document.getElementById('sidebar');
        if (!sidebar) return;

        sidebar.classList.add('no-transition');  // Disable transitions

        const savedState = localStorage.getItem('cooknookSidebarState');
        sidebar.classList.toggle('expanded', savedState === 'expanded');

        sidebar.offsetHeight;  // Force reflow to apply styles immediately

        requestAnimationFrame(() => {
            sidebar.classList.remove('no-transition');  // Re-enable on next frame
        });
    }
    isMobileView = newIsMobileView;  // Update the state for next re-size event
}

// Sidebar state-persistence
function setupSideBarState() {
    localStorage.removeItem('sidebarState'); // Clear legacy key on load

    const sidebar = document.getElementById('sidebar');
    const toggleButton = document.getElementById('sidebar-toggle-btn');

    // Key and Class used for state
    const STATE_KEY = 'cooknookSidebarState';
    const EXPANDED_CLASS = 'expanded';

    function loadState() {  // Check status on every page load
        const savedState = localStorage.getItem(STATE_KEY);
        if (savedState === 'expanded' && sidebar) {
            sidebar.classList.add(EXPANDED_CLASS);  // Default is collapsed
        }
    }

    function saveState() {
        const isCurrentlyExpanded = sidebar.classList.contains(EXPANDED_CLASS);
        if (isCurrentlyExpanded) {
            localStorage.setItem(STATE_KEY, 'expanded');
        } else {
            localStorage.setItem(STATE_KEY, 'collapsed');
        }
    }

    loadState();  // Initial load to set state

    if (sidebar && sidebar.classList.contains(EXPANDED_CLASS)) {
        sidebar.style.transition = 'none';
    }

    if (toggleButton && sidebar) {
        toggleButton.addEventListener('click', function (event) {
            event.preventDefault();
            sidebar.style.transition = '';  // Re-enable transition
            // Update width variable immediately
            const isNowExpanded = sidebar.classList.toggle(EXPANDED_CLASS);
            document.documentElement.style.setProperty(
                '--sidebar-width',
                isNowExpanded ? '250px' : '60px'
            );
            toggleTooltipsByState(isNowExpanded);
            saveState();
        });
    }
    // Don't show tips if sidebar is expanded
    toggleTooltipsByState(sidebar?.classList.contains(EXPANDED_CLASS));
}

// Show action-menu when hovering over userIcon or loginIcon
function attachHoverDropdown(container) {
    const dropdownTrigger = container.querySelector('a');
    if (!dropdownTrigger) return;

    const dropdown = new bootstrap.Dropdown(dropdownTrigger);
    let hideTimeout;

    const delayedHide = () => {
        hideTimeout = setTimeout(() => {
            if (!container.matches(':hover')) {
                dropdown.hide();
            }
        }, 150);
    };

    container.addEventListener('mouseenter', () => {
        clearTimeout(hideTimeout);
        dropdown.show();
    });

    container.addEventListener('mouseleave', delayedHide);
}

function setupHoverDropdown() {
    if (document.body.classList.contains('auth-page')) {
        return; // No hover behavior on login page
    }

    ['userIcon', 'loginIcon'].forEach(id => {
        const container = document.getElementById(id);
        if (container) {
            attachHoverDropdown(container);
        }
    });
}

// =====================================
//   -- INFINITE SCROLL PAGINATION --
// =====================================

let isFetching = false;
let nextPageUrl = null;
let observer = null;

function initRecipePagination() {
    const footer = document.getElementById('pagination-footer');
    if (!footer) return;

    nextPageUrl = footer.dataset.nextPageUrl;
    observeFooter(footer);
}

function observeFooter(footer) {
    if (observer) observer.disconnect();

    observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !isFetching && nextPageUrl) {
                fetchNextPage(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '200px',
        threshold: 0
    });

    observer.observe(footer);
}

function fetchNextPage(footer) {
    isFetching = true;
    console.log('FETCH:', nextPageUrl);

    fetch(nextPageUrl, {
        headers: { 'X-Requested-With': 'XMLHttpRequest'}
    })
    .then(res => res.text())
    .then(html => {
        const container = document.getElementById('recipe-list-container');

        footer.remove();
        container.insertAdjacentHTML('beforeend', html);

        const newFooter = container.querySelector('#pagination-footer');
        nextPageUrl = newFooter ? newFooter.dataset.nextPageUrl : null;

        if (newFooter) {
            observeFooter(newFooter);
        } else if (observer) {
            observer.disconnect();
        }
    })
    .catch(err => console.error('Pagination error:', err))
    .finally(() => {
        isFetching = false;
    });
}

// =================================
//       --- TOOLTIP LOGIC ---
// =================================

let tooltipList =  [];

function setTooltipPlacement() {
    const sidebar = document.getElementById('sidebar');  // Only Target tooltips inside the sideBar element
    const isMobileView = window.innerWidth <= 768;       // Bootstrap 'md' breakpoint is 768px

    if (!sidebar) {
        initializeTooltips();  // Initialize page as-is
        return;
    }

    const sidebarTooltips = sidebar.querySelectorAll('[data-bs-toggle="tooltip"]');

    if (sidebarTooltips.length) {
        sidebarTooltips.forEach(el => {
            el.setAttribute(
                'data-bs-placement',
                isMobileView ? 'top' : 'right'  // Placement based on screen size
            );
        });
    }

    initializeTooltips();  // Re-initialize or update list
}

// Initialize Bootstrap tooltips
function initializeTooltips() {
    // Dispose of any existing tooltips
    if (tooltipList.length) {
        tooltipList.forEach(t => {
            if (t && typeof t.dispose === 'function') {
                t.dispose();
            }
        });
    }
    tooltipList = [];

    // Standard tooltips (exclude comment-action-btn)
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]:not(.comment-action-btn)');
    if (tooltipTriggerList.length) {
        const standardTooltips = [...tooltipTriggerList].map(el =>
            new bootstrap.Tooltip(el, { container: 'body' })
        );
        tooltipList.push(...standardTooltips);
    }

    // Comment action tooltips (hover only)
    const actionTriggers = document.querySelectorAll('.comment-action-btn:not([data-bs-toggle="tooltip"])');
    if (actionTriggers.length) {
        const actionTooltips = [...actionTriggers].map(el =>
            new bootstrap.Tooltip(el, { container: 'body', trigger: 'hover' })
        );
        tooltipList.push(...actionTooltips);
    }
}

// Disable tooltips when sidebar is expanded
function toggleTooltipsByState(isExpanded) {
    // If expanded, dispose of all tooltips. If collapsed, re-initialize them
    if (isExpanded) {
        tooltipList.forEach(t => t?.dispose?.());
        tooltipList = [];  // Clear the list
    } else {
        initializeTooltips();  // Only re-init if not expanded
    }
}

// ==================================
//       --- INITIALIZATION ---
// ==================================

// Wait for DOM to fully load before running scripts
document.addEventListener('DOMContentLoaded', function() {
    const sidebar = document.getElementById('sidebar');

    setupFollowDelegation();  // Replaces initializeFollowButton()
    setupLikeDelegation();    // For like-unlike button
    setupSideBarState();
    setupHoverDropdown();

    if (document.documentElement.classList.contains('sidebar-expanded-immediate')) {
        document.documentElement.classList.remove('sidebar-expanded-immediate');
    }

    setTooltipPlacement();   // Check window size and place tips accordingly
    handleResizeStateFix();  // Ensure sidebar matches viewport immediately
    initRecipePagination();  // Init pagination observer on first load

    // HTMX integration for search pagination refresh
    document.body.addEventListener('htmx:afterSwap', evt => {
        // Check if new content contains recipe grid or is the container
        const hasRecipes = evt.detail.target.querySelector('#recipe-list-container')
            || evt.detail.target.id === 'recipe-list-container';

        if (hasRecipes) {
            // Reset pagination state cleanly
            isFetching = false;
            nextPageUrl = null;

            initRecipePagination();  // Re-init pagination logic
            setTooltipPlacement();   // Re-init tooltips for new content
        }
    });

    let resizeTimer;  // Listen for window resize events
    window.addEventListener('resize', () => {
        handleResizeStateFix();  // Run sidebar fix on breakpoint crossing
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(setTooltipPlacement, 100);  // Delay trigger
    });
});
