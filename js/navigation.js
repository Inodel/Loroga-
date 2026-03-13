/**
 * Navigation System for Loroga Static Site
 * Intercepts navigation links and redirects to correct folder paths
 */

(function() {
  'use strict';

  console.log('[Navigation] Starting navigation system...');

  // Map of href patterns to actual folder paths
  const ROUTE_MAP = {
    // Main pages
    '/': '/',
    '/index.html': '/',
    '/contact-us': '/Contacts/',
    '/contact': '/Contacts/',
    '/contacts': '/Contacts/',
    '/case-study': '/Case-study/',
    '/case-studies': '/Case-study/',
    '/casestudy': '/Case-study/',
    '/insights': '/Insights/',
    '/blog': '/Insights/',
    '/sectors': '/Sectors/',
    '/industries': '/Sectors/',
    '/what-we-do': '/Whatwedo/',
    '/whatwedo': '/Whatwedo/',
    '/services': '/Whatwedo/',
    '/who-we-are': '/Whoarewe/',
    '/whoarewe': '/Whoarewe/',
    '/studio': '/Whoarewe/',
    '/about': '/Whoarewe/',
    '/about-us': '/Whoarewe/',
    
    // Sector sub-pages - Energy
    '/sectors/energy': '/Sectors/Energy/',
    '/sectors/energy-industries': '/Sectors/Energy/',
    '/energy': '/Sectors/Energy/',
    '/energy-industries': '/Sectors/Energy/',
    
    // Sector sub-pages - Retail & Commerce
    '/sectors/retail-commerce': '/Sectors/Retail&Commerce/',
    '/sectors/retail': '/Sectors/Retail&Commerce/',
    '/sectors/commerce': '/Sectors/Retail&Commerce/',
    '/retail-commerce': '/Sectors/Retail&Commerce/',
    '/retail': '/Sectors/Retail&Commerce/',
    '/commerce': '/Sectors/Retail&Commerce/',
    
    // Sector sub-pages - Agency For Property
    '/sectors/agency-for-property': '/Sectors/AgencyForProperty/',
    '/sectors/agencyforproperty': '/Sectors/AgencyForProperty/',
    '/sectors/property': '/Sectors/AgencyForProperty/',
    '/agency-for-property': '/Sectors/AgencyForProperty/',
    '/agencyforproperty': '/Sectors/AgencyForProperty/',
    '/property': '/Sectors/AgencyForProperty/',
    
    // Sector sub-pages - Leading Investment
    '/sectors/leading-investment': '/Sectors/LeadingInvestment/',
    '/sectors/leadinginvestment': '/Sectors/LeadingInvestment/',
    '/sectors/investment': '/Sectors/LeadingInvestment/',
    '/leading-investment': '/Sectors/LeadingInvestment/',
    '/leadinginvestment': '/Sectors/LeadingInvestment/',
    '/investment': '/Sectors/LeadingInvestment/',
    
    // Sector sub-pages - SaaS & Technology
    '/sectors/sass-technology': '/Sectors/Sass&Technology/',
    '/sectors/sasstechnology': '/Sectors/Sass&Technology/',
    '/sectors/technology': '/Sectors/Sass&Technology/',
    '/sectors/saas': '/Sectors/Sass&Technology/',
    '/sass-technology': '/Sectors/Sass&Technology/',
    '/sasstechnology': '/Sectors/Sass&Technology/',
    '/technology': '/Sectors/Sass&Technology/',
    '/saas': '/Sectors/Sass&Technology/',
    
    // Sector sub-pages - Food & Manufacturing
    '/sectors/food-manufacturing': '/Sectors/LeadingFood&Manufacturing/',
    '/sectors/foodmanufacturing': '/Sectors/LeadingFood&Manufacturing/',
    '/sectors/food': '/Sectors/LeadingFood&Manufacturing/',
    '/sectors/manufacturing': '/Sectors/LeadingFood&Manufacturing/',
    '/food-manufacturing': '/Sectors/LeadingFood&Manufacturing/',
    '/foodmanufacturing': '/Sectors/LeadingFood&Manufacturing/',
    '/food': '/Sectors/LeadingFood&Manufacturing/',
    '/manufacturing': '/Sectors/LeadingFood&Manufacturing/',
    
    // What We Do sub-pages
    '/whatwedo/ai-design-agency': '/Whatwedo/ai-design-agency/',
    '/whatwedo/branding': '/Whatwedo/Branding/',
    '/whatwedo/immersive': '/Whatwedo/Immersive/',
    '/whatwedo/websites-platform': '/Whatwedo/WebsitesPlatform/',
    '/ai-design-agency': '/Whatwedo/ai-design-agency/',
    '/branding': '/Whatwedo/Branding/',
    '/immersive': '/Whatwedo/Immersive/',
    '/websites-platform': '/Whatwedo/WebsitesPlatform/'
  };

  // Get target path from href
  function getTargetFromHref(href) {
    if (!href) return null;
    
    // Normalize href (remove trailing slash, lowercase for matching)
    const normalized = href.toLowerCase().replace(/\/$/, '');
    
    // Check direct match
    if (ROUTE_MAP[href]) return ROUTE_MAP[href];
    if (ROUTE_MAP[normalized]) return ROUTE_MAP[normalized];
    
    // Check if href contains any of our route keys
    for (const [key, value] of Object.entries(ROUTE_MAP)) {
      if (normalized.includes(key) || key.includes(normalized)) {
        return value;
      }
    }
    
    return null;
  }

  // Calculate relative path for navigation
  function getRelativePath(targetPath) {
    if (!targetPath) return null;
    
    const currentPath = window.location.pathname;
    const depth = (currentPath.match(/\//g) || []).length - 1;
    
    if (depth > 0 && targetPath.startsWith('/')) {
      // We're in a subfolder, need to go up first
      return '../'.repeat(depth) + targetPath.substring(1);
    }
    
    return targetPath;
  }

  // Navigate to target
  function navigateTo(targetPath) {
    const relativePath = getRelativePath(targetPath);
    if (!relativePath) return false;

    console.log('[Navigation] Navigating to:', targetPath, '(relative:', relativePath + ')');
    window.location.href = relativePath;
    return true;
  }

  // Handle click on navigation links - use capture phase for early interception
  function handleClick(e) {
    console.log('[Navigation] Click detected on:', e.target.tagName, e.target.className);
    
    // Get the actual clicked element and traverse up
    let target = e.target;
    let link = null;
    let clickText = '';
    
    // Try to find a clickable element (go up to 7 levels)
    for (let i = 0; i < 7 && target; i++) {
      console.log('  Level', i, ':', target.tagName, target.className, 'text:', target.textContent?.substring(0, 30));
      
      // Check if this element or its children have navigation text
      const elemText = target.textContent || target.getAttribute('aria-label') || '';
      if (elemText) clickText = elemText;
      
      if (target.matches('a, button, [role="button"], [onclick], [data-href], [tabindex="0"]') ||
          (target.style && target.style.cursor === 'pointer') ||
          target.classList.toString().includes('nav') ||
          target.classList.toString().includes('link') ||
          target.classList.toString().includes('menu') ||
          target.classList.toString().includes('item') ||
          target.classList.toString().includes('dropdown') ||
          target.classList.toString().includes('option') ||
          target.classList.toString().includes('overlay') ||
          target.classList.toString().includes('popup') ||
          target.classList.toString().includes('modal')) {
        link = target;
        break;
      }
      target = target.parentElement;
    }
    
    // If no link found in parent chain, check if click is inside a dropdown/overlay menu
    if (!link) {
      // Check if the click is inside any dropdown menu overlay
      const menuOverlay = e.target.closest('[class*="dropdown"], [class*="menu"], [class*="overlay"], [class*="popup"], [role="menu"], [role="listbox"]');
      if (menuOverlay) {
        link = menuOverlay;
        clickText = menuOverlay.textContent || '';
        console.log('[Navigation] Found menu overlay:', link.className);
      }
    }
    
    if (!link) {
      console.log('[Navigation] No clickable element found');
      return;
    }
    
    const href = link.getAttribute('href') || link.getAttribute('data-href') || '';
    const text = clickText.trim();
    
    console.log('[Navigation] Found link:', { href: href.substring(0, 50), text: text.substring(0, 50) });
    
    // Skip external links, mailto, tel, etc.
    if (href.startsWith('http://') || 
        href.startsWith('https://') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('javascript:')) {
      console.log('[Navigation] Skipping external/special link');
      return;
    }
    
    // Check if this is a navigation link we should handle
    let targetPath = getTargetFromHref(href);
    
    // If no href match, try to match by text content
    if (!targetPath && text) {
      const textLower = text.toLowerCase().trim();
      console.log('[Navigation] Checking text match for:', textLower);
      
      // Sector sub-pages by text
      if (textLower.includes('energy') || (textLower.includes('energy') && textLower.includes('utilities'))) targetPath = '/Sectors/Energy/';
      else if (textLower.includes('retail') || textLower.includes('commerce') || (textLower.includes('retail') && textLower.includes('commerce'))) targetPath = '/Sectors/Retail&Commerce/';
      else if (textLower.includes('agency') || textLower.includes('property') || (textLower.includes('agency') && textLower.includes('property'))) targetPath = '/Sectors/AgencyForProperty/';
      else if (textLower.includes('investment') || (textLower.includes('leading') && textLower.includes('investment'))) targetPath = '/Sectors/LeadingInvestment/';
      else if (textLower.includes('technology') || textLower.includes('saas') || (textLower.includes('saas') && textLower.includes('technology'))) targetPath = '/Sectors/Sass&Technology/';
      else if (textLower.includes('food') || textLower.includes('manufacturing') || (textLower.includes('food') && textLower.includes('manufacturing'))) targetPath = '/Sectors/LeadingFood&Manufacturing/';
      
      // What We Do sub-pages by text
      else if ((textLower.includes('ai') && textLower.includes('design')) || textLower.includes('ai design agency')) targetPath = '/Whatwedo/ai-design-agency/';
      else if (textLower.includes('branding')) targetPath = '/Whatwedo/Branding/';
      else if (textLower.includes('immersive')) targetPath = '/Whatwedo/Immersive/';
      else if (textLower.includes('websites') || textLower.includes('platform') || textLower.includes('digital') || textLower.includes('websites & digital')) targetPath = '/Whatwedo/WebsitesPlatform/';
      
      // Who Are We
      else if (textLower.includes('who') && textLower.includes('are') || textLower.includes('who we are') || textLower.includes('studio') || textLower.includes('about')) targetPath = '/Whoarewe/';
    }
    
    if (targetPath) {
      e.preventDefault();
      e.stopPropagation();
      
      console.log('[Navigation] NAVIGATING to:', targetPath);
      
      // Small delay to ensure event is fully stopped
      setTimeout(() => {
        navigateTo(targetPath);
      }, 10);
      
      return false;
    }
    
    console.log('[Navigation] No matching route found');
  }

  // Also handle React Router style navigation
  function setupReactNavigation() {
    // Intercept pushState (used by React Router)
    const originalPushState = history.pushState;
    history.pushState = function(...args) {
      console.log('[Navigation] pushState intercepted:', args[2]);
      return originalPushState.apply(this, args);
    };
    
    // Intercept replaceState
    const originalReplaceState = history.replaceState;
    history.replaceState = function(...args) {
      console.log('[Navigation] replaceState intercepted:', args[2]);
      return originalReplaceState.apply(this, args);
    };
  }

  // Initialize
  function init() {
    console.log('[Navigation] Initializing...');
    console.log('[Navigation] Current location:', window.location.pathname);
    console.log('[Navigation] Route map loaded:', Object.keys(ROUTE_MAP).length, 'routes');
    
    // Add click handler (use capture phase to intercept early)
    document.addEventListener('click', handleClick, true);
    
    // Setup React navigation interception
    setupReactNavigation();
    
    // Expose API globally
    window.LorogaNav = {
      navigate: (pageKey) => {
        const key = pageKey.toLowerCase().replace(/[\s-]/g, '');
        const targetMap = {
          'home': '/',
          'contacts': '/Contacts/',
          'casestudy': '/Case-study/',
          'insights': '/Insights/',
          'sectors': '/Sectors/',
          'whatwedo': '/Whatwedo/',
          'whoarewe': '/Whoarewe/',
          'energy': '/Sectors/Energy/',
          'retailcommerce': '/Sectors/Retail&Commerce/',
          'property': '/Sectors/AgencyForProperty/',
          'investment': '/Sectors/LeadingInvestment/',
          'technology': '/Sectors/Sass&Technology/'
        };
        const target = targetMap[key];
        if (target) {
          navigateTo(target);
        } else {
          console.warn('[Navigation] Unknown page:', pageKey);
        }
      },
      go: {
        home: () => navigateTo('/'),
        contacts: () => navigateTo('/Contacts/'),
        caseStudy: () => navigateTo('/Case-study/'),
        insights: () => navigateTo('/Insights/'),
        sectors: () => navigateTo('/Sectors/'),
        energy: () => navigateTo('/Sectors/Energy/'),
        retailCommerce: () => navigateTo('/Sectors/Retail&Commerce/'),
        property: () => navigateTo('/Sectors/AgencyForProperty/'),
        investment: () => navigateTo('/Sectors/LeadingInvestment/'),
        technology: () => navigateTo('/Sectors/Sass&Technology/'),
        whatWeDo: () => navigateTo('/Whatwedo/'),
        whoAreWe: () => navigateTo('/Whoarewe/')
      }
    };
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.altKey) {
        switch(e.key.toLowerCase()) {
          case 'h':
            e.preventDefault();
            window.LorogaNav.go.home();
            break;
          case 'c':
            e.preventDefault();
            window.LorogaNav.go.contacts();
            break;
        }
      }
    });
    
    console.log('[Navigation] Ready!');
    console.log('[Navigation] Click any nav link or use: window.LorogaNav.navigate("energy")');
  }

  // Start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
