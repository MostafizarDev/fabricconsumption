// ============================================
// UTILITIES.JS - Common Functions
// ============================================

// Get element value as number
function v(id) {
    return parseFloat(document.getElementById(id)?.value) || 0;
}

// Get element by ID
function el(id) {
    return document.getElementById(id);
}

// Set text content of an element
function set(id, val) {
    const e = el(id);
    if (e) e.textContent = val;
}

// Format number with decimal places
function fmt(n, d = 3) {
    return isNaN(n) ? '—' : n.toFixed(d);
}

// Get total of two inputs (actual + allowance)
function tot(aId, bId) {
    return v(aId) + v(bId);
}

// Update seam allowance total display
function saUpdate(aId, bId, tId, unit = 'cm') {
    const total = v(aId) + v(bId);
    const span = el(tId);
    if (span) span.innerHTML = total.toFixed(1) + ' ' + unit;
}

// Convert cm to inch
function cmToInch(cm) {
    return cm / 2.54;
}

// Convert inch to cm
function inchToCm(inch) {
    return inch * 2.54;
}

// ========== URL ROUTING (WEB + FUTURE MOBILE APP FRIENDLY) ==========
const FC_PAGE_ROUTES = {
    marker: '/marker-consumption',
    pricing: '/pricing-costing',
    knit: '/knit-garments',
    knitpant: '/knit-pant',
    woven: '/woven-shirt',
    booking: '/booking-sheet',
    knitprice: '/pricing-costing/knit-price',
    zipper: '/zipper',
    trims: '/trims',
    fob: '/pricing-costing/fob-costing',
    sizeratio: '/size-ratio',
    converter: '/converter',
    myformulas: '/my-formulas',
    about: '/about',
    contact: '/contact',
    privacy: '/privacy-policy',
    terms: '/terms-of-use',
    disclaimer: '/disclaimer',
    faq: '/faq'
};

const FC_PAGE_TITLES = {
    marker: 'Marker Consumption',
    pricing: 'Pricing & Costing',
    knit: 'Knit Garments',
    knitpant: 'Knit Pant',
    woven: 'Woven T-shirt',
    booking: 'Booking Sheet',
    knitprice: 'Knit Price',
    zipper: 'Zipper Consumption Planner',
    trims: 'Trims Calculator',
    fob: 'FOB Costing',
    sizeratio: 'Size Ratio',
    converter: 'Unit Converter',
    myformulas: 'My Workspace',
    about: 'About Us',
    contact: 'Contact Us',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    disclaimer: 'Disclaimer',
    faq: 'Help & FAQ'
};

function getPageIdFromPath(pathname = window.location.pathname) {
    const path = pathname.replace(/\/+$/, '') || '/';
    if (path === '/knit-price') return 'knitprice';
    if (path === '/fob-costing') return 'fob';
    const match = Object.entries(FC_PAGE_ROUTES).find(([, route]) => route === path);
    // Never silently fall back to Knit Garments: an unknown URL must not
    // briefly activate the wrong calculator during page initialization.
    return match ? match[0] : null;
}

function getRouteForPage(pageId) {
    return FC_PAGE_ROUTES[pageId] || '/';
}

 
// ========== SEO METADATA (HEAD ONLY; NO VISIBLE UI CHANGES) ==========
const FC_SEO_PAGES = {
    home: {
        title: 'Fabric Consumption | Garment Calculator Suite',
        description: 'Practical garment calculators for knit and woven fabric consumption, marker planning, fabric booking, size ratios, trims, zipper calculations and garment costing.',
        canonical: '/'
    },
    marker: {
        title: 'Garment Marker Consumption Calculator | Fabric Consumption',
        description: 'Calculate garment marker fabric consumption using marker dimensions, fabric width, GSM, length and wastage. Prepare clear fabric consumption summaries.',
        canonical: '/marker-consumption'
    },
    pricing: {
        title: 'Garment Pricing & Costing Calculators | Fabric Consumption',
        description: 'Explore garment pricing tools for knit fabric cost per meter and garment FOB, C&F and CIF costing calculations.',
        canonical: '/pricing-costing'
    },
    knit: {
        title: 'Knit Fabric Consumption Calculator | Fabric Consumption',
        description: 'Estimate knit garment fabric consumption using body measurements, GSM, seam allowance, optional components and wastage.',
        canonical: '/knit-garments'
    },
    knitpant: {
        title: 'Knit Pant Fabric Consumption Calculator | Fabric Consumption',
        description: 'Estimate fabric requirements for knit pants, joggers and related garment components using measurements, GSM, order quantity and wastage.',
        canonical: '/knit-pant'
    },
    woven: {
        title: 'Woven Shirt Fabric Consumption Calculator | Fabric Consumption',
        description: 'Calculate woven shirt fabric requirements from garment measurements, fabric width, order quantity, components and wastage.',
        canonical: '/woven-shirt'
    },
    booking: {
        title: 'Garment Fabric Booking Sheet Calculator | Fabric Consumption',
        description: 'Prepare a garment fabric booking sheet with style details, size ratio, marker information and fabric booking summaries.',
        canonical: '/booking-sheet'
    },
    knitprice: {
        title: 'Knit Fabric Cost Per Meter Calculator | Fabric Consumption',
        description: 'Calculate knit fabric length and cost per meter using fabric weight, GSM, width and price per kilogram.',
        canonical: '/pricing-costing/knit-price'
    },
    zipper: {
        title: 'Garment Zipper Consumption Calculator | Fabric Consumption',
        description: 'Plan garment zipper specifications, finished zipper length, required order quantity and optional zipper cost.',
        canonical: '/zipper'
    },
    trims: {
        title: 'Garment Trims Consumption Calculator | Fabric Consumption',
        description: 'Estimate sewing thread, button and interlining requirements for garment production using standard ratios or measured inputs.',
        canonical: '/trims'
    },
    fob: {
        title: 'Garment FOB Costing Calculator | Fabric Consumption',
        description: 'Calculate garment costing and estimate FOB, C&F and CIF prices using order and cost details.',
        canonical: '/pricing-costing/fob-costing'
    },
    sizeratio: {
        title: 'Garment Size Ratio & Assortment Calculator | Fabric Consumption',
        description: 'Plan garment size ratios, color-wise quantities, marker assortment and carton packing for apparel orders.',
        canonical: '/size-ratio'
    },
    converter: {
        title: 'Fabric GSM & Measurement Unit Converter | Fabric Consumption',
        description: 'Convert garment measurements, fabric length, area, weight, GSM and common textile production units.',
        canonical: '/converter'
    },
    myformulas: {
        title: 'My Workspace | Fabric Consumption',
        description: 'Your personal workspace for saved garment formulas, work notes and useful references.',
        canonical: '/my-formulas',
        robots: 'noindex,nofollow'
    },
    about: {
        title: 'About Fabric Consumption | Garment Calculator Suite',
        description: 'Learn about Fabric Consumption, a practical browser-based toolkit for garment fabric calculations, production planning and costing.',
        canonical: '/about'
    },
    contact: {
        title: 'Contact Fabric Consumption | Feedback & Support',
        description: 'Contact the Fabric Consumption team for feedback, calculation issues, questions and suggestions about the garment calculator tools.',
        canonical: '/contact'
    },
    privacy: {
        title: 'Privacy Policy | Fabric Consumption',
        description: 'Read the Fabric Consumption privacy policy and learn how information and browser-based tool data are handled.',
        canonical: '/privacy-policy'
    },
    terms: {
        title: 'Terms of Use | Fabric Consumption',
        description: 'Review the terms and conditions for using the Fabric Consumption garment calculator suite.',
        canonical: '/terms-of-use'
    },
    disclaimer: {
        title: 'Disclaimer | Fabric Consumption',
        description: 'Read important information about calculation estimates, accuracy and production verification when using Fabric Consumption.',
        canonical: '/disclaimer'
    },
    faq: {
        title: 'Help & FAQ | Fabric Consumption',
        description: 'Find help and answers about using Fabric Consumption garment calculators, entering measurements and preparing calculation reports.',
        canonical: '/faq'
    }
};

function fcSetMeta(selector, attribute, value, content) {
    let node = document.head.querySelector(selector);
    if (!node) {
        node = document.createElement('meta');
        node.setAttribute(attribute, value);
        document.head.appendChild(node);
    }
    node.setAttribute('content', content);
}

function updatePageSEO(pageId) {
    const isHome = window.location.pathname === '/';
    const seo = FC_SEO_PAGES[isHome ? 'home' : pageId] || FC_SEO_PAGES.home;
    const canonicalUrl = 'https://fabricconsumption.vercel.app' + seo.canonical;
    document.title = seo.title;
    fcSetMeta('meta[name="description"]', 'name', 'description', seo.description);
    fcSetMeta('meta[name="robots"]', 'name', 'robots', seo.robots || 'index,follow,max-image-preview:large');
    fcSetMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    fcSetMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'Fabric Consumption');
    fcSetMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
    fcSetMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
    fcSetMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    fcSetMeta('meta[property="og:image"]', 'property', 'og:image', 'https://fabricconsumption.vercel.app/image/fabricconsumption.svg');
    fcSetMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary');
    fcSetMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    fcSetMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const breadcrumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://fabricconsumption.vercel.app/' },
            { '@type': 'ListItem', 'position': 2, 'name': seo.title.split(' | ')[0], 'item': canonicalUrl }
        ]
    };
    let schema = document.getElementById('fc-page-breadcrumb-schema');
    if (!schema) {
        schema = document.createElement('script');
        schema.type = 'application/ld+json';
        schema.id = 'fc-page-breadcrumb-schema';
        document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify(breadcrumb);
}

// ========== PAGE NAVIGATION ==========
function showPage(pageId, btn, routeOptions = {}) {
    // Ignore unknown routes instead of activating a default calculator.
    if (!pageId || !FC_PAGE_ROUTES[pageId]) return;

    // Knit Price and FOB Costing now live as calculator views inside one Pricing & Costing page.
    const isPricingView = ['knitprice', 'fob'].includes(pageId);
    const mainPageId = isPricingView ? 'pricing' : pageId;
    if (isPricingView) window.FC_ACTIVE_PRICING_VIEW = pageId;
    if (pageId === 'pricing' && !window.FC_ACTIVE_PRICING_VIEW) window.FC_ACTIVE_PRICING_VIEW = 'knitprice';

    // Each deployed calculator page contains only its own workspace.
    // If the requested workspace is not part of this document, load its dedicated route.
    const route = getRouteForPage(pageId);
    const targetPage = document.getElementById('page-' + mainPageId);
    if (!targetPage) {
        if (route && window.location.pathname !== route) {
            window.location.assign(route);
        }
        return;
    }

    // Keep browser URL, refresh, bookmarks, and browser back/forward in sync.
    if (!routeOptions.fromHistory && route && window.location.pathname !== route) {
        if (window.self !== window.top) {
            window.parent.postMessage({ type: 'fc-workspace-route', pageId }, window.location.origin);
        } else {
            const method = routeOptions.replace ? 'replaceState' : 'pushState';
            window.history[method]({ pageId }, '', route);
        }
    }

    const pageTitle = FC_PAGE_TITLES[pageId] || 'Garment Calculator Suite';
    updatePageSEO(pageId);

    // Hide the current document's pages, then show its workspace.
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    targetPage.classList.add('active');

    // Switch the calculator view inside Pricing & Costing.
    if (mainPageId === 'pricing') {
        const activeView = isPricingView ? pageId : (window.FC_ACTIVE_PRICING_VIEW || 'knitprice');
        document.querySelectorAll('[data-pricing-panel]').forEach(panel => {
            panel.classList.toggle('active', panel.getAttribute('data-pricing-panel') === activeView);
        });
        document.querySelectorAll('[data-pricing-view]').forEach(tab => {
            const selected = tab.getAttribute('data-pricing-view') === activeView;
            tab.classList.toggle('active', selected);
            tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        });
    }

    // Update active top-level navigation tab.
    document.querySelectorAll('.tab-btn').forEach(button => button.classList.remove('active'));
    const activeTab = btn || document.querySelector('.tab-btn[data-page="' + mainPageId + '"]');
    if (activeTab) activeTab.classList.add('active');

    // Recalculate based on page
    if (pageId === 'marker' && typeof calcMarkerConsumption === 'function') {
        setTimeout(() => calcMarkerConsumption(), 50);
    } else if (pageId === 'knit' && typeof calcKnitGarments === 'function') {
        setTimeout(() => calcKnitGarments(), 50);
    } else if (pageId === 'knitpant' && typeof calcKnitPant === 'function') {
        setTimeout(() => calcKnitPant(), 50);
    } else if (pageId === 'woven' && typeof calcWoven === 'function') {
        setTimeout(() => calcWoven(), 50);
    } else if (pageId === 'booking' && typeof calcBooking === 'function') {
        setTimeout(() => calcBooking(), 50);
    } else if (pageId === 'knitprice' && typeof calcKnitPrice === 'function') {
        setTimeout(() => calcKnitPrice(), 50);
    } else if (pageId === 'zipper' && typeof calcZipper === 'function') {
        setTimeout(() => calcZipper(), 50);
    } else if (pageId === 'trims' && typeof calcThread === 'function') {
        setTimeout(() => {
            if (typeof calcThread === 'function') calcThread();
            if (typeof calcButton === 'function') calcButton();
            if (typeof calcInterlining === 'function') calcInterlining();
        }, 50);
    } else if (pageId === 'fob' && typeof calcFOB === 'function') {
        setTimeout(() => calcFOB(), 50);
    } else if (pageId === 'sizeratio' && typeof calcSizeRatio === 'function') {
        setTimeout(() => calcSizeRatio(), 50);
    } else if (pageId === 'converter' && typeof initConverters === 'function') {
        // Converter already initialized
    } else if (pageId === 'myformulas' && typeof loadMyFormulas === 'function') {
        setTimeout(() => loadMyFormulas(), 50);
    }
}

// ========== PDF GENERATOR ==========
function generatePDF(title, contentHtml) {
    // Prefer a new tab, but fall back to a print iframe if the browser blocks pop-ups.
    let printWindow = null;
    let printFrame = null;

    try {
        printWindow = window.open('', '_blank', 'width=1200,height=900');
    } catch (error) {
        printWindow = null;
    }

    let logoSvg = document.querySelector('.logo-image')?.outerHTML || '';
    // Make the complete FABRIC CONSUMPTION wordmark black, while leaving the icon and subtitle unchanged.
    logoSvg = logoSvg.replace(/(<text\b[^>]*>)(FABRIC|CONSUMPTION)(<\/text>)/g, (match, open, word, close) => {
        const blackOpen = open
            .replace(/\sfill="[^"]*"/, ' fill="#0F172A"')
            .replace(/\sstroke="[^"]*"/, ' stroke="#0F172A"')
            .replace(/\sfilter="[^"]*"/, '');
        return blackOpen + word + close;
    });

    const fullHtml = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>${title}</title>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { font-family: 'Inter', Arial, sans-serif; padding: 8mm; width: 210mm; min-height: 297mm; max-width: none; margin: 0 auto; color: #0f172a; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                h1 { color: #0f172a; border-bottom: 2px solid #0ea5e9; padding-bottom: 10px; margin-bottom: 20px; }
                h2 { color: #1e293b; font-size: 18px; margin: 20px 0 10px 0; }
                h3 { color: #475569; font-size: 14px; margin: 15px 0 8px 0; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
                th { background: #f8fafc; font-weight: 600; }
                .total-row { background: #dbeafe; font-weight: bold; }
                .footer { margin-top: 40px; text-align: center; font-size: 11px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 20px; }
                .box { background: linear-gradient(135deg, #0f172a, #1e3a5f); color: white; padding: 20px; border-radius: 12px; text-align: center; margin: 20px 0; }
                .box-value { font-size: 32px; font-weight: 800; }
                .highlight { color: #0ea5e9; }

                .report { width: 100%; max-width: none; margin: 0 auto; color: #0f172a; }
                .report-header { display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 0 0 18px; border-bottom: 3px solid #2563eb; }
                .report-brand { display: inline-flex; align-items: center; background: transparent !important; padding: 0 !important; border-radius: 0 !important; }
                .report-brand svg { display: block; width: 360px; height: auto; }
                .report-header .subtitle { display: none; }
                .brand { font-size: 24px; font-weight: 800; letter-spacing: -0.6px; color: #0f172a; }
                .brand span { color: #0f172a; }
                .subtitle { margin-top: 4px; font-size: 9px; font-weight: 700; letter-spacing: 2px; color: #64748b; }
                .report-title { text-align: right; }
                .eyebrow { font-size: 9px; font-weight: 700; letter-spacing: 1.8px; color: #2563eb; margin-bottom: 3px; }
                .report-title h1 { border: 0; padding: 0; margin: 0; font-size: 22px; color: #0f172a; }
                .report-id { margin-top: 4px; font-size: 9px; color: #64748b; font-family: monospace; }
                .meta-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin: 16px 0; }
                .meta-grid > div { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 7px; padding: 9px 11px; }
                .meta-grid span, .info-grid span, .summary-card span { display: block; font-size: 8px; text-transform: uppercase; letter-spacing: .8px; color: #64748b; margin-bottom: 4px; }
                .meta-grid strong, .info-grid strong { font-size: 11px; color: #0f172a; }
                .section { border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; margin: 14px 0; background: #fff; }
                .section-head { background: #eff6ff; color: #10182d; padding: 8px 11px; font-size: 9px; font-weight: 700; letter-spacing: 1px; display: flex; align-items: center; gap: 7px; border-bottom: 1px solid #dbeafe; }
                .report-icon { width: 13px; height: 13px; flex: 0 0 13px; display: inline-block; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
                .section-head .report-icon { color: #2563eb; }
                .metric-head { display: flex; align-items: center; gap: 6px; margin-bottom: 5px; }
                .metric-head .report-icon { color: #2563eb; }
                .metric-head span { margin-bottom: 0; }
                .note { display: flex; align-items: flex-start; gap: 7px; }
                .info-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; padding: 13px; }
                table { margin: 0; font-size: 9px; }
                th, td { padding: 7px 6px; border: 1px solid #e2e8f0; }
                th { background: #f1f5f9; color: #334155; font-size: 8px; text-transform: uppercase; letter-spacing: .3px; }
                td { color: #1e293b; }
                .muted { color: #64748b; font-size: 7px; margin-top: 2px; }
                .summary-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; margin: 14px 0; }
                .summary-card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; background: #fff; }
                .summary-card strong { display: block; font-size: 18px; line-height: 1.1; color: #0f172a; }
                .summary-card small { display: block; margin-top: 3px; font-size: 8px; color: #64748b; }
                .summary-card.primary { background: #eff6ff; border-color: #93c5fd; }
                .summary-card.primary strong { color: #2563eb; font-size: 21px; }
                .status-grid { display: flex; flex-wrap: wrap; gap: 6px 7px; padding: 9px 10px; align-items: center; }
                .status { display: inline-flex; align-items: center; gap: 5px; flex: 0 0 auto; min-width: 0; white-space: nowrap; border: 1px solid #e2e8f0; border-radius: 999px; padding: 4px 8px; font-size: 8px; color: #334155; background: #f8fafc !important; }
                .status b { float: none; margin-left: 1px; font-size: 7px; font-weight: 700; }
                .status.included { border-color: #bbf7d0; background: #f0fdf4 !important; color: #166534; }
                .status.included b { color: #15803d; }
                .status.excluded { border-color: #e2e8f0; background: #f8fafc !important; color: #64748b; }
                .status.excluded b { color: #64748b; }
                .comments-section { min-height: 57px; margin: 10px 0 12px; padding: 7px 10px 7px; border: 1px solid #cbd5e1; border-radius: 6px; }
                .comments-title { margin-bottom: 0; color: #475569; font-size: 8px; font-weight: 700; letter-spacing: 1px; }
                .comments-writing-area { height: 30px; background: transparent; }
                .status-section { margin-top: 8px; }
                .consumption-table th:nth-child(7) { width: 6%; white-space: nowrap; font-size: 6.5px; }
                .formula { border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; margin: 14px 0; }
                .formula-text { padding: 11px; font-family: monospace; font-size: 9px; line-height: 1.7; color: #334155; }
                /* Compact FOB PDF sections to reduce unnecessary page height. */
                .fob-cost-report .compact-fob-breakdown { margin: 8px 0; }
                .fob-cost-report .compact-fob-breakdown .section-head,
                .fob-cost-report .compact-fob-formula .section-head { padding: 5px 9px; font-size: 8px; }
                .fob-cost-report .compact-fob-breakdown table { font-size: 8px; line-height: 1.15; }
                .fob-cost-report .compact-fob-breakdown th,
                .fob-cost-report .compact-fob-breakdown td { padding: 3px 6px; }
                .fob-cost-report .compact-fob-formula { margin: 8px 0; }
                .fob-cost-report .compact-fob-formula .formula-text { padding: 7px 10px; font-size: 8px; line-height: 1.35; }
                .fob-cost-report .compact-fob-formula .formula-text > div { margin: 2px 0; }
                .fob-cost-report .compact-fob-formula .formula-text strong { color: #0f172a; }
                .note { background: #fffbeb; border: 1px solid #fde68a; border-radius: 7px; padding: 9px 11px; font-size: 8px; color: #92400e; margin-top: 14px; }
                .report-footer { display: flex; justify-content: space-between; gap: 12px; border-top: 1px solid #e2e8f0; margin-top: 18px; padding-top: 9px; font-size: 8px; color: #94a3b8; }
                .report-footer a { color: inherit; text-decoration: underline; cursor: pointer; }
                .fabric-type-table { table-layout: fixed; font-size: 8px; }
                .fabric-type-table th, .fabric-type-table td { padding: 6px 5px; overflow-wrap: anywhere; }
                .fabric-type-table th { font-size: 7px; }
                .consumption-table { table-layout: fixed; font-size: 8px; }
                .consumption-table th, .consumption-table td { padding: 6px 3px; overflow-wrap: anywhere; vertical-align: middle; text-align: center; }
                .consumption-table th { font-size: 7.5px; letter-spacing: 0; text-align: center; }
                .consumption-table th:nth-child(1) { width: 3%; }
                .consumption-table th:nth-child(2) { width: 14%; }
                .consumption-table th:nth-child(3), .consumption-table th:nth-child(4), .consumption-table th:nth-child(5) { width: 6.2%; }
                .consumption-table th:nth-child(6) { width: 5%; }
                .consumption-table th:nth-child(8), .consumption-table th:nth-child(9) { width: 9%; }
                .consumption-table th:nth-child(10) { width: 9%; }
                .consumption-table th:nth-child(11) { width: 12%; }
                .consumption-table th:nth-child(12) { width: 13.5%; }
                .extra-summary { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 10px 0 14px; }
                .extra-summary > div { border: 1px solid #dbeafe; background: #f8fafc; border-radius: 7px; padding: 9px; }
                .extra-summary span, .approval-grid span { display: block; font-size: 7px; letter-spacing: .6px; color: #64748b; margin-bottom: 5px; }
                .extra-summary strong { font-size: 9px; color: #0f172a; }
                .approval-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 26px; padding: 10px 0; }
                .approval-grid > div { border-bottom: 1px solid #cbd5e1; padding-bottom: 7px; }
                .approval-grid strong { font-size: 8px; color: #334155; }
                .good-text { color: #047857 !important; }
                .draft-text { color: #b45309 !important; font-size: 8px !important; }

                /* Booking Sheet PDF styles must live in this print window stylesheet. */
                .booking-pdf-report { width:100%; max-width:194mm; margin:0 auto; font-size:9px; }
                .booking-pdf-report .report-header { align-items:center; gap:12px; padding-bottom:10px; margin-bottom:10px; border-bottom:2px solid #2563eb; }
                .booking-pdf-report .report-brand svg { width:260px; max-width:100%; height:auto; }
                .booking-pdf-report .report-title { flex:0 0 42%; }
                .booking-pdf-report .report-title h1 { font-size:19px; line-height:1.2; }
                .booking-pdf-report .booking-pdf-meta { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:7px; margin:9px 0 11px; }
                .booking-pdf-report .booking-pdf-meta>div { min-width:0; padding:7px 8px; border:1px solid #e2e8f0; border-radius:6px; background:#f8fafc; }
                .booking-pdf-report .booking-pdf-meta span,
                .booking-pdf-report .booking-pdf-info span { display:block; margin:0 0 3px; color:#64748b; font-size:7px; font-weight:800; letter-spacing:.55px; }
                .booking-pdf-report .booking-pdf-meta strong,
                .booking-pdf-report .booking-pdf-info strong { display:block; color:#1e293b; font-size:9px; line-height:1.3; overflow-wrap:anywhere; }
                .booking-pdf-report .section { margin:8px 0; border:1px solid #dbe3ed; border-radius:7px; overflow:hidden; page-break-inside:avoid; }
                .booking-pdf-report .section-head { padding:6px 9px; font-size:8px; background:#eff6ff; }
                .booking-pdf-report .booking-pdf-info { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:8px 10px; padding:9px 10px; }
                .booking-pdf-report table { width:100%; table-layout:fixed; border-collapse:collapse; margin:0; font-size:7px; }
                .booking-pdf-report th,.booking-pdf-report td { padding:5px 4px; border:1px solid #e2e8f0; text-align:center; vertical-align:middle; overflow-wrap:anywhere; line-height:1.25; }
                .booking-pdf-report th { background:#f1f5f9; color:#334155; font-size:6.5px; letter-spacing:0; }
                .booking-pdf-report td { color:#1e293b; }
                .booking-pdf-report .formula { margin:8px 0; }
                .booking-pdf-report .formula-text { padding:7px 9px; font-size:7px; line-height:1.45; }
                .booking-pdf-report .booking-pdf-metrics { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:7px; margin:9px 0; page-break-inside:avoid; }
                .booking-pdf-report .booking-pdf-metrics .summary-card { min-width:0; padding:8px; border:1px solid #e2e8f0; border-radius:7px; background:#fff; }
                .booking-pdf-report .booking-pdf-metrics .summary-card.primary { background:#eff6ff; border-color:#bfdbfe; }
                .booking-pdf-report .booking-pdf-metrics .summary-card strong { display:block; font-size:14px; line-height:1.2; overflow-wrap:anywhere; }
                .booking-pdf-report .booking-pdf-metrics .summary-card small { font-size:7px; line-height:1.3; }
                .booking-pdf-report .booking-pdf-comments { margin:8px 0; padding:8px 9px; min-height:48px; border:1px solid #cbd5e1; border-radius:6px; page-break-inside:avoid; }
                .booking-pdf-report .booking-pdf-comments strong { display:block; margin-bottom:5px; color:#475569; font-size:7px; letter-spacing:.7px; }
                .booking-pdf-report .booking-pdf-comments>div { height:24px; }
                .booking-pdf-report .booking-pdf-note { margin:14px 0 24px; padding:7px 9px; border:1px solid #fde68a; border-radius:6px; background:#fffbeb; color:#92400e; font-size:7px; line-height:1.4; page-break-inside:avoid; }
                .booking-pdf-report .booking-pdf-signatures { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; margin:16px 0 10px; page-break-inside:avoid; }
                .booking-pdf-report .booking-pdf-signatures>div { display:flex; flex-direction:column; min-height:44px; }
                .booking-pdf-report .booking-pdf-signatures span { display:block; color:#64748b; font-size:7px; font-weight:800; letter-spacing:.7px; }
                .booking-pdf-report .booking-pdf-signatures i { display:block; height:20px; margin-top:3px; border-bottom:1px solid #94a3b8; }
                .booking-pdf-report .booking-pdf-signatures small { margin-top:3px; color:#94a3b8; font-size:6.5px; }
                .booking-pdf-report .report-footer { margin-top:9px; padding-top:6px; font-size:7px; }

                @page { size: A4 portrait; margin: 0; }
                @media print {
                    html, body { width: 210mm; min-height: 297mm; margin: 0; }
                    body { padding: 8mm; max-width: none; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                    .no-print { display: none !important; }
                }
            </style>
        </head>
        <body>
            ${contentHtml}
        </body>
        </html>
    `;

    // Replace the report's plain brand block with the exact app logo.
    const brandedHtml = fullHtml.replace(
        '<div class="brand">FABRIC <span>CONSUMPTION</span></div>',
        '<div class="report-brand">' + logoSvg + '</div>'
    );

    try {
        if (printWindow) {
            printWindow.document.open();
            printWindow.document.write(brandedHtml);
            printWindow.document.close();
            printWindow.focus();

            setTimeout(() => {
                try {
                    printWindow.print();
                } catch (error) {
                    console.error('PDF print error:', error);
                    if (typeof showToast === 'function') showToast('PDF print failed. Please try again.', 'error');
                }
            }, 500);
            return true;
        }

        // Popup blocked: print the same branded report from a temporary hidden iframe.
        printFrame = document.createElement('iframe');
        printFrame.setAttribute('title', 'PDF report print view');
        printFrame.style.position = 'fixed';
        printFrame.style.right = '0';
        printFrame.style.bottom = '0';
        printFrame.style.width = '1px';
        printFrame.style.height = '1px';
        printFrame.style.border = '0';
        printFrame.style.opacity = '0';
        document.body.appendChild(printFrame);

        const frameWindow = printFrame.contentWindow;
        const frameDocument = frameWindow.document;
        frameDocument.open();
        frameDocument.write(brandedHtml);
        frameDocument.close();

        const cleanupFrame = () => {
            if (printFrame && printFrame.parentNode) printFrame.parentNode.removeChild(printFrame);
            printFrame = null;
        };
        frameWindow.addEventListener('afterprint', cleanupFrame, { once: true });

        setTimeout(() => {
            try {
                frameWindow.focus();
                frameWindow.print();
                // Some browsers do not fire afterprint for iframe printing.
                setTimeout(cleanupFrame, 60000);
            } catch (error) {
                console.error('PDF iframe print error:', error);
                cleanupFrame();
                if (typeof showToast === 'function') showToast('PDF print failed. Please try again.', 'error');
            }
        }, 700);
        return true;
    } catch (error) {
        console.error('PDF generation error:', error);
        try { if (printWindow && !printWindow.closed) printWindow.close(); } catch (_) {}
        try { if (printFrame && printFrame.parentNode) printFrame.parentNode.removeChild(printFrame); } catch (_) {}
        if (typeof showToast === 'function') showToast('PDF report could not be generated.', 'error');
        return false;
    }
}

// ========== TOAST NOTIFICATION ==========
function showToast(message, type = 'info') {
    let toast = document.getElementById('global-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'global-toast';
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #1e293b;
            color: white;
            padding: 10px 20px;
            border-radius: 8px;
            font-size: 13px;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s;
            pointer-events: none;
            white-space: nowrap;
        `;
        document.body.appendChild(toast);
    }

    const colors = {
        success: '#10b981',
        error: '#ef4444',
        info: '#0ea5e9',
        warning: '#f59e0b'
    };

    toast.style.backgroundColor = colors[type] || '#1e293b';
    toast.textContent = message;
    toast.style.opacity = '1';

    setTimeout(() => {
        toast.style.opacity = '0';
    }, 3000);
}

// ========== EXPORT FUNCTIONS TO GLOBAL ==========
window.v = v;
window.el = el;
window.set = set;
window.fmt = fmt;
window.tot = tot;
window.saUpdate = saUpdate;
window.cmToInch = cmToInch;
window.inchToCm = inchToCm;
window.showPage = showPage;
window.generatePDF = generatePDF;
window.showToast = showToast;
