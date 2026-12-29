import './styles/app.css';
import './styles/admin.css';
import { renderHomeScreen } from './screens/Home';
import { renderAboutScreen } from './screens/About';
import { renderProductsScreen } from './screens/Products';
import { renderContactScreen } from './screens/Contact';
import { renderServicesScreen } from './screens/Services';
import { renderGalleryScreen } from './screens/Gallery';
import { renderActivitiesScreen } from './screens/Activities';
import { renderVerifyScreen } from './screens/Verify';

// Admin Screens
import { renderAdminDashboard } from './screens/admin/Dashboard';
import { renderAdminProducts } from './screens/admin/ManageProducts';
import { renderAdminContent } from './screens/admin/ManageContent';
import { renderAdminInquiries } from './screens/admin/ManageInquiries';
import { renderAdminUsers } from './screens/admin/ManageUsers';
import { renderLogin } from './screens/admin/Login';

const appRoot = document.querySelector('#app');

window.initAnimations = function() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
};

const routes = {
  home: renderHomeScreen,
  about: renderAboutScreen,
  products: renderProductsScreen,
  contact: renderContactScreen,
  services: renderServicesScreen,
  gallery: renderGalleryScreen,
  activities: renderActivitiesScreen,
  verify: renderVerifyScreen,
  'admin-login': renderLogin,
  'admin-dashboard': renderAdminDashboard,
  'admin-products': renderAdminProducts,
  'admin-content': renderAdminContent,
  'admin-inquiries': renderAdminInquiries,
  'admin-users': renderAdminUsers,
};

const metaData = {
  home: {
    title: 'Sankara Nigeria Limited | Tractors, Implements & Agricultural Machinery in Nigeria',
    desc: 'In stock in Kano with nationwide delivery: LOVOL 754, Massey Ferguson MF 375, RK 904, Zoomlion harvesters, heavy-duty farm implements, and genuine OEM spare parts.',
    robots: 'index, follow'
  },
  about: {
    title: 'About Us | Sankara Nigeria Limited — Mechanizing Nigeria Since 1986',
    desc: 'Learn how Sankara Nigeria Limited powers Nigerian agribusinesses and smallholder farms from Kano with certified tractors, implements, and technical support since 1986.',
    robots: 'index, follow'
  },
  products: {
    title: 'Tractors, Harvesters & Farm Implements in Kano | Sankara Nigeria Limited',
    desc: 'Explore LOVOL 754, MF 375, RK 904, ZL 110, RG108+ harvesters, rotary tillers, disc ploughs, and genuine spare parts in stock in Kano for nationwide delivery.',
    robots: 'index, follow'
  },
  contact: {
    title: 'Contact Sales & Request a Quote | Sankara Nigeria Limited',
    desc: 'Get in touch with Sankara Nigeria Limited in Kano for tractor pricing, fleet quotes, spare parts inquiries, and agricultural mechanization partnerships.',
    robots: 'index, follow'
  },
  services: {
    title: 'After-Sales Maintenance, Spare Parts & Training | Sankara Nigeria Limited',
    desc: 'Certified operator training, preventive maintenance, OEM spare parts supply, and 24/7 technical field support for farms across Nigeria.',
    robots: 'index, follow'
  },
  gallery: {
    title: 'Media Gallery & Exhibitions | Sankara Nigeria Limited',
    desc: 'See photos from Sankara Nigeria Limited machinery exhibitions, Lovol technical workshops, facility tours, and field demonstrations.',
    robots: 'index, follow'
  },
  activities: {
    title: 'Corporate Activities & Workshops | Sankara Nigeria Limited',
    desc: 'Follow Sankara Nigeria Limited agricultural workshops, international manufacturer visits, and mechanization partnerships across Nigeria.',
    robots: 'index, follow'
  },
  verify: {
    title: 'Staff ID Verification | Sankara Nigeria Limited',
    desc: 'Official QR verification portal for Sankara Nigeria Limited staff ID cards.',
    robots: 'noindex, nofollow'
  },
  'admin-login': { title: 'Admin Access | Sankara', desc: 'Secure login for Sankara Nigeria Limited management system.', robots: 'noindex, nofollow' },
  'admin-dashboard': { title: 'Admin Dashboard | Sankara', desc: 'Sankara Nigeria Limited management dashboard.', robots: 'noindex, nofollow' },
  'admin-products': { title: 'Manage Products | Sankara', desc: 'Manage Sankara products.', robots: 'noindex, nofollow' },
  'admin-content': { title: 'Manage Content | Sankara', desc: 'Manage Sankara content.', robots: 'noindex, nofollow' },
  'admin-inquiries': { title: 'Manage Inquiries | Sankara', desc: 'Manage Sankara inquiries.', robots: 'noindex, nofollow' },
  'admin-users': { title: 'Admin Users | Sankara', desc: 'Manage system administrators and permissions.', robots: 'noindex, nofollow' },
};

const routeToPath = {
  home: '/home',
  about: '/about',
  products: '/product',
  services: '/service',
  contact: '/contact',
  gallery: '/gallery',
  activities: '/activities',
  verify: '/verify',
  'admin-login': '/admin/login',
  'admin-dashboard': '/admin',
  'admin-products': '/admin/products',
  'admin-content': '/admin/content',
  'admin-inquiries': '/admin/inquiries',
  'admin-users': '/admin/users'
};

const pathToRoute = {
  '/': 'home',
  '/home': 'home',
  '/about': 'about',
  '/product': 'products',
  '/products': 'products',
  '/service': 'services',
  '/services': 'services',
  '/contact': 'contact',
  '/gallery': 'gallery',
  '/activities': 'activities',
  '/verify': 'verify',
  '/admin': 'admin-dashboard',
  '/admin/login': 'admin-login',
  '/admin/products': 'admin-products',
  '/admin/content': 'admin-content',
  '/admin/inquiries': 'admin-inquiries',
  '/admin/users': 'admin-users'
};

function updateMeta(routeName) {
  const meta = metaData[routeName] || {
    title: 'Sankara Nigeria Limited | Agricultural Machinery & Tractors in Nigeria',
    desc: 'Premium tractors, farm implements, and genuine OEM spare parts in Kano with nationwide delivery.',
    robots: 'index, follow'
  };
  document.title = meta.title;

  const setMetaAttr = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  const canonicalPath = routeName === 'home' ? '/' : (routeToPath[routeName] || '/');
  const canonicalUrl = `https://www.sankaranigerialimited.com${canonicalPath}`;

  setMetaAttr('meta[name="description"]', 'content', meta.desc);
  setMetaAttr('meta[name="robots"]', 'content', meta.robots || 'index, follow');
  setMetaAttr('link[rel="canonical"]', 'href', canonicalUrl);
  setMetaAttr('meta[property="og:title"]', 'content', meta.title);
  setMetaAttr('meta[property="og:description"]', 'content', meta.desc);
  setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl);
  setMetaAttr('meta[name="twitter:title"]', 'content', meta.title);
  setMetaAttr('meta[name="twitter:description"]', 'content', meta.desc);
}

window.navigate = function(routeName, pushState = true) {
  if (!appRoot) return;

  const originalRoute = routeName;

  // Auth Guard
  const token = localStorage.getItem('admin_token');
  if (routeName.startsWith('admin-')) {
    if (routeName === 'admin-login' && token) {
      routeName = 'admin-dashboard';
    } else if (routeName !== 'admin-login' && !token) {
      routeName = 'admin-login';
    }

    // Permission check if logged in
    if (token && routeName !== 'admin-login') {
      const permissions = JSON.parse(localStorage.getItem('admin_permissions') || 'null');
      if (permissions !== null) {
        if (!permissions.includes(routeName)) {
          if (permissions.length > 0) {
            routeName = permissions[0];
          } else {
            localStorage.removeItem('admin_token');
            routeName = 'admin-login';
          }
        }
      }
    }
  }

  updateMeta(routeName);
  
  if (!routeName.startsWith('admin-')) {
    document.body.classList.remove('admin-mode');
  }

  const urlPath = routeToPath[routeName] || '/home';
  const targetUrl = routeName === 'verify' ? `${urlPath}${window.location.search}` : urlPath;

  // Render the screen if it's new, OR if we are showing home on the root URL
  const screenPathChanged = window.location.pathname !== urlPath;
  const isTargetHomeOnRoot = routeName === 'home' && (window.location.pathname === '/' || window.location.pathname === '/home');
  const isVerifyRoute = routeName === 'verify';
  
  if (screenPathChanged || isTargetHomeOnRoot || isVerifyRoute || appRoot.children.length === 0) {
    appRoot.innerHTML = '';
    const screenRenderer = routes[routeName] || renderHomeScreen;
    appRoot.appendChild(screenRenderer());
  }

  // Update history state
  if (pushState) {
    window.history.pushState({ route: routeName }, '', targetUrl);
  } else if (originalRoute !== routeName) {
    window.history.replaceState({ route: routeName }, '', targetUrl);
  }

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Attach event listeners to new navigation links
  document.querySelectorAll('[data-route]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const route = e.target.closest('[data-route]').getAttribute('data-route');
      window.navigate(route);
    });
  });

  // Re-run animation observers if necessary
  if (window.initAnimations) {
    window.initAnimations();
  }
}

function hasVerifyQueryParam() {
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get('id') || '').trim();
  if (!raw) return false;
  return /^(?:(?:SNL|SANK)-ID-)?\d+$/i.test(raw);
}

// Initial Navigation
window.addEventListener('popstate', (e) => {
  const path = window.location.pathname;
  if (hasVerifyQueryParam() && (path === '/' || path === '/home' || path === '/verify')) {
    window.navigate('verify', false);
    return;
  }
  const route = pathToRoute[path] || 'home';
  window.navigate(route, false);
});

// Start the app (Parse initial URL) - Robust for Production
const initialPath = window.location.pathname;
const initialHasVerifyId = hasVerifyQueryParam();
let initialRoute = pathToRoute[initialPath] || 'home';

if (initialHasVerifyId && (initialPath === '/' || initialPath === '/home' || initialPath === '/verify')) {
  initialRoute = 'verify';
  if (initialPath !== '/verify') {
    window.history.replaceState({ route: 'verify' }, '', `/verify${window.location.search}`);
  }
  window.navigate('verify', false);
} else if (initialPath === '/') {
  window.navigate('home', true);
} else {
  window.navigate(initialRoute, false);
}

// Dismiss the Splash Screen after initial load
const splash = document.getElementById('splash-screen');
if (splash) {
  if (initialRoute === 'verify') {
    splash.remove();
  } else {
    setTimeout(() => {
      splash.classList.add('fade-out');
      setTimeout(() => splash.remove(), 600);
    }, 1000); // 1.0s delay for high-end aesthetic transition
  }
}


