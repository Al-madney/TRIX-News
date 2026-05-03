// ===== TRIX NEWS - APP.JS =====

// ===== STATE =====
const state = {
  user: null,
  posts: [],
  comments: {},
  savedPosts: [],
  currentPage: 'feed',
  editingPost: null,
  filterCategory: 'all',
  searchQuery: '',
  users: []
};

// ===== SAMPLE DATA =====
const DEMO_POSTS = [
  {
    id: 1, title: "Nigeria's Economy Shows Strong Recovery Signs in Q2 2025",
    excerpt: "The Central Bank of Nigeria has released data showing a 4.2% GDP growth in the second quarter, driven by the agricultural and technology sectors. Analysts are cautiously optimistic.",
    content: `The Central Bank of Nigeria has released its latest quarterly economic report, indicating a robust 4.2% GDP growth in Q2 2025. This marks a significant turnaround from the challenges faced in the previous year.\n\nThe agricultural sector, long the backbone of Nigeria's economy, has seen a 7.1% increase in output, thanks to improved irrigation infrastructure and government subsidies for smallholder farmers. Meanwhile, the tech industry — particularly fintech startups — continues to attract significant foreign investment.\n\nAnalysts from the International Monetary Fund have praised Nigeria's fiscal discipline, noting that inflation has been brought down to 18% from a peak of 33% last year. The naira has stabilized against major currencies, trading at approximately ₦1,450 to the dollar.\n\nHowever, experts caution that structural challenges remain. Unemployment, particularly among youth, continues to be a pressing concern, with the rate hovering around 33%. Power supply issues also continue to hamper manufacturing growth.\n\nThe Federal Government's Economic Recovery Plan, launched in January, appears to be yielding results, though economists stress that sustained implementation will be critical for long-term stability.`,
    category: 'Economy', author: 'Aminu Danladi', authorInitials: 'AD',
    date: '2025-12-01', likes: 24, comments: 7, image: null, published: true
  },
  {
    id: 2, title: "Northern Nigeria Education Summit Calls for Tech Integration",
    excerpt: "Over 500 educators and policymakers gathered in Kaduna to discuss the future of education across the 19 northern states, with a focus on digital literacy.",
    content: `The Northern Nigeria Education Summit 2025 brought together over 500 educators, policymakers, and technology entrepreneurs in Kaduna this week, with a unified call for integrating technology into the region's educational system.\n\nKeynote speaker Professor Hauwa Ibrahim of Bayero University outlined a five-year roadmap to equip every secondary school in the north with computer labs and internet connectivity. She emphasized that "the digital divide is becoming an educational divide, and we cannot afford to let our children fall behind."\n\nSeveral tech companies, including Andela and Flutterwave, pledged to sponsor coding bootcamps across the region. The state governments of Kano, Kaduna, and Sokoto signed a memorandum of understanding to co-fund a ₦15 billion digital infrastructure project.\n\nThe summit also addressed the challenge of out-of-school children, with UNICEF data showing that over 10 million children in northern Nigeria are not enrolled in school. Participants agreed that mobile learning apps and radio-based education programs could help bridge this gap.\n\n"Education is the most powerful weapon we have," said Malam Yakubu Sani, the Minister of Education. "We must harness technology to make it accessible to every child, from Sokoto to Borno."`,
    category: 'Education', author: 'Zainab Usman', authorInitials: 'ZU',
    date: '2025-11-28', likes: 18, comments: 4, image: null, published: true
  },
  {
    id: 3, title: "Ibadan Hosts West Africa's Largest Agricultural Fair",
    excerpt: "The ancient city of Ibadan is set to host the 12th edition of the West Africa Agricultural Expo, drawing farmers and agribusinesses from 16 countries.",
    content: `Ibadan, the capital of Oyo State, is buzzing with excitement as it prepares to host the 12th edition of the West Africa Agricultural Expo — the largest gathering of agricultural stakeholders on the continent.\n\nFrom December 5 to 10, over 8,000 participants from 16 West African countries are expected at the International Conference Centre, Ibadan. The event will feature cutting-edge farming machinery, drought-resistant seed varieties, and innovations in food processing.\n\nOyo State Governor Seyi Makinde, who launched the event, described it as "a proud moment for Ibadan and for all of Yorubaland." He announced a new state agritech fund of ₦5 billion, designed to help young farmers access modern equipment through low-interest loans.\n\nAmong the highlights is a pavilion dedicated to women in agriculture — a first for the expo. The pavilion will showcase female-led farming cooperatives from Ogun, Oyo, and Kwara states, demonstrating innovations in cassava processing and poultry farming.\n\nThe Federal Ministry of Agriculture will also launch its new National Food Security Index at the expo, which ranks states by their food production capacity and vulnerability to food shortages.`,
    category: 'Agriculture', author: 'Folake Adeyemi', authorInitials: 'FA',
    date: '2025-11-25', likes: 31, comments: 11, image: null, published: true
  },
  {
    id: 4, title: "Youth Entrepreneurs Disrupting Transport Sector Across Nigeria",
    excerpt: "A new wave of logistics startups founded by Nigerians under 30 is transforming last-mile delivery, motorcycle taxis, and intercity travel.",
    content: `A new generation of Nigerian entrepreneurs, most under 30, is rapidly transforming the country's transportation and logistics landscape. From Lagos to Kano, tech-powered solutions are replacing informal arrangements that have existed for decades.\n\nStartups like RideNaija, SwiftLogix, and CargoFlow have together raised over $120 million in venture capital in the past 18 months. RideNaija alone claims to have onboarded over 50,000 motorcycle and tricycle operators on its platform, providing them with insurance, income tracking tools, and access to microloans for vehicle repairs.\n\nIn Ibadan, 26-year-old Rotimi Afolabi launched CityLink — an intercity bus booking app that has partnered with 30 transport companies across the southwest. "We are removing the middleman and giving passengers safety guarantees," Rotimi told TRIX News. "Every bus on our platform is inspected and every driver is background-checked."\n\nThe innovation is not without challenges. Traditional transport unions have resisted some platforms, and regulatory frameworks have not kept pace with the rapid changes. FRSC Director General Shehu Mohammed has called for dialogue between regulators, startups, and existing transport operators.\n\nDespite the hurdles, the sector's growth signals a broader trend: Nigeria's youth dividend, long discussed in policy circles, is beginning to show tangible economic results.`,
    category: 'Technology', author: 'Chidi Okonkwo', authorInitials: 'CO',
    date: '2025-11-20', likes: 42, comments: 15, image: null, published: true
  },
  {
    id: 5, title: "TRIX NEWS: Bringing Real Info to Every Nigerian Home",
    excerpt: "Takwardawa Real Info Xpress was founded on a simple principle: every Nigerian deserves accurate, timely, and trustworthy news regardless of location or background.",
    content: `Welcome to TRIX NEWS — Takwardawa Real Info Xpress. Our mission is simple: to deliver accurate, real, and timely information to every Nigerian home, from the busiest streets of Lagos to the quietest villages of the north.\n\nIn an era of misinformation and sensationalism, TRIX NEWS stands apart. Our editorial team is committed to fact-checking, balance, and context. Every story we publish goes through a rigorous verification process before it reaches you.\n\nWe cover what matters to Nigerians: politics, economics, education, agriculture, health, technology, and culture. We give voice to the stories that mainstream media overlooks — the farmer in Kebbi who invented a solar-powered irrigation pump, the teacher in Gombe who educates 200 students with zero government support, the young woman in Anambra who built a business empire from ₦5,000.\n\nTRIX NEWS is more than a news platform. It is a community of Nigerians who believe in the power of information to change lives. Join us. Read. Share. Comment. Contribute.\n\nBecause Real Info changes everything.`,
    category: 'About', author: 'TRIX Editorial', authorInitials: 'TE',
    date: '2025-11-15', likes: 67, comments: 22, image: null, published: true
  }
];

const DEMO_USERS = [
  { id: 1, name: 'Admin User', email: 'admin@trixnews.com', password: 'admin123', role: 'admin', joined: '2025-01-01' },
  { id: 2, name: 'Madaniyyu Halliru', email: 'madaniyyu@trixnews.com', password: 'password', role: 'editor', joined: '2025-03-15' },
  { id: 3, name: 'Demo Reader', email: 'reader@trixnews.com', password: 'reader123', role: 'user', joined: '2025-06-20' }
];

const DEMO_COMMENTS = {
  1: [
    { id: 1, author: 'Ibrahim Musa', initials: 'IM', text: 'This is great news for Nigeria! The agricultural sector has always been our strength.', time: '2 hours ago' },
    { id: 2, author: 'Ngozi Eze', initials: 'NE', text: 'Inflation still at 18% is not something to celebrate. Real wages are still very low.', time: '3 hours ago' }
  ],
  2: [
    { id: 1, author: 'Teacher Bala', initials: 'TB', text: 'I attended this summit. The energy and commitment from educators was amazing.', time: '1 day ago' }
  ],
  3: [
    { id: 1, author: 'Farmer Gbenga', initials: 'FG', text: 'Ibadan always represents! Proud of our city hosting this important event.', time: '5 hours ago' }
  ]
};

const CATEGORIES = ['All', 'Economy', 'Education', 'Agriculture', 'Technology', 'Politics', 'Health', 'Culture', 'Sports', 'About'];

// ===== INIT =====
function init() {
  const savedState = loadFromStorage();
  if (savedState) {
    state.posts = savedState.posts || DEMO_POSTS;
    state.users = savedState.users || DEMO_USERS;
    state.comments = savedState.comments || DEMO_COMMENTS;
    state.savedPosts = savedState.savedPosts || [];
    state.user = savedState.user || null;
  } else {
    state.posts = [...DEMO_POSTS];
    state.users = [...DEMO_USERS];
    state.comments = { ...DEMO_COMMENTS };
    state.savedPosts = [];
  }
  applyTheme();
  renderNavbar();
  renderHero();
  renderFeed();
  renderSidebar();
  renderAdminPanel();
  setupEventListeners();
  showPage('feed');
  console.log('TRIX NEWS loaded ✓');
}

// ===== STORAGE =====
function saveToStorage() {
  try {
    localStorage.setItem('trixnews_state', JSON.stringify({
      posts: state.posts,
      users: state.users,
      comments: state.comments,
      savedPosts: state.savedPosts,
      user: state.user
    }));
  } catch(e) {}
}

function loadFromStorage() {
  try {
    const d = localStorage.getItem('trixnews_state');
    return d ? JSON.parse(d) : null;
  } catch(e) { return null; }
}

// ===== THEME =====
function applyTheme() {
  const isDark = localStorage.getItem('trixnews_theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('trixnews_theme', next);
}

// ===== NAVBAR =====
function renderNavbar() {
  document.getElementById('nav-user-section').innerHTML = state.user
    ? `<span class="post-author" style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-mid)">
        <div class="avatar">${getInitials(state.user.name)}</div>${state.user.name.split(' ')[0]}
       </span>
       ${state.user.role === 'admin' || state.user.role === 'editor'
         ? `<button class="btn btn-outline btn-sm" onclick="showPage('admin')">⚙ Admin</button>` : ''}
       <button class="btn btn-ghost btn-sm" onclick="logout()">Logout</button>`
    : `<button class="btn btn-ghost btn-sm" onclick="showPage('login')">Login</button>
       <button class="btn btn-primary btn-sm" onclick="showPage('register')">Sign Up</button>`;
}

// ===== HERO =====
function renderHero() {
  const featured = state.posts.filter(p => p.published)[0];
  if (!featured) return;
  document.getElementById('hero-featured').innerHTML = `
    <div class="featured-card">
      <div class="featured-img">📰</div>
      <div class="featured-body">
        <span class="post-category">${featured.category}</span>
        <h3 onclick="openPost(${featured.id})" style="cursor:pointer">${featured.title}</h3>
        <p style="font-size:0.9rem;color:var(--text-light)">${featured.excerpt.substring(0,100)}...</p>
      </div>
    </div>`;
}

// ===== FEED =====
function renderFeed() {
  let posts = state.posts.filter(p => p.published);

  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    posts = posts.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  if (state.filterCategory !== 'all') {
    posts = posts.filter(p => p.category.toLowerCase() === state.filterCategory.toLowerCase());
  }

  const feed = document.getElementById('posts-feed');
  if (!posts.length) {
    feed.innerHTML = `<div class="empty-state"><div class="icon">📭</div>No posts found. Try a different filter or search.</div>`;
    return;
  }

  feed.innerHTML = posts.map((post, i) => `
    <div class="post-card" style="animation-delay:${i * 0.06}s">
      ${post.image ? `<div class="post-card-img"><img src="${post.image}" alt="${post.title}" loading="lazy"></div>` : ''}
      <div class="post-body">
        <div class="post-meta">
          <div class="post-author">
            <div class="avatar">${post.authorInitials}</div>
            ${post.author}
          </div>
          <span class="post-category">${post.category}</span>
          <span class="post-date">${formatDate(post.date)}</span>
        </div>
        <h2 onclick="openPost(${post.id})">${post.title}</h2>
        <p class="excerpt">${post.excerpt}</p>
        <div class="post-actions">
          <button class="action-btn ${isLiked(post.id) ? 'liked' : ''}" onclick="toggleLike(${post.id}, this)">
            ${isLiked(post.id) ? '❤️' : '🤍'} <span class="count">${post.likes}</span> Like
          </button>
          <button class="action-btn" onclick="toggleComments(${post.id})">
            💬 <span class="count">${(state.comments[post.id] || []).length}</span> Comment
          </button>
          <button class="action-btn ${isSaved(post.id) ? 'saved' : ''}" onclick="toggleSave(${post.id}, this)">
            ${isSaved(post.id) ? '🔖' : '📌'} ${isSaved(post.id) ? 'Saved' : 'Save'}
          </button>
          <a class="read-more" onclick="openPost(${post.id})">Read more →</a>
          ${canEdit() ? `
            <button class="action-btn btn-sm" onclick="editPost(${post.id})" style="border-color:var(--gold);color:var(--gold)">✏ Edit</button>
            <button class="action-btn btn-sm" onclick="deletePost(${post.id})" style="border-color:#ef4444;color:#ef4444">🗑 Delete</button>
          ` : ''}
        </div>
      </div>
      <div class="comments-section" id="comments-${post.id}">
        ${renderComments(post.id)}
      </div>
    </div>
  `).join('');
}

// ===== COMMENTS =====
function renderComments(postId) {
  const comms = state.comments[postId] || [];
  return `
    <h4 style="font-family:var(--font-display);font-size:1rem;margin-bottom:1rem;color:var(--text-dark)">
      💬 ${comms.length} Comment${comms.length !== 1 ? 's' : ''}
    </h4>
    ${state.user ? `
      <div class="comment-form">
        <div class="avatar" style="margin-top:4px">${getInitials(state.user.name)}</div>
        <textarea id="comment-input-${postId}" placeholder="Share your thoughts..." rows="2"></textarea>
        <button class="btn btn-primary btn-sm" style="align-self:flex-end" onclick="submitComment(${postId})">Post</button>
      </div>
    ` : `<p style="font-size:0.85rem;color:var(--text-light);margin-bottom:1rem"><a onclick="showPage('login')" style="color:var(--gold);cursor:pointer">Login</a> to comment.</p>`}
    ${comms.length ? comms.map(c => `
      <div class="comment-item">
        <div class="avatar" style="width:32px;height:32px;font-size:0.75rem">${c.initials}</div>
        <div class="comment-content">
          <div class="comment-author">${c.author}</div>
          <div class="comment-text">${c.text}</div>
          <div class="comment-time">${c.time}</div>
        </div>
      </div>
    `).join('') : '<p class="empty-state" style="padding:1rem 0">Be the first to comment!</p>'}
  `;
}

function toggleComments(postId) {
  const el = document.getElementById(`comments-${postId}`);
  el.classList.toggle('open');
}

function submitComment(postId) {
  if (!state.user) { showToast('Please login to comment', 'info'); showPage('login'); return; }
  const input = document.getElementById(`comment-input-${postId}`);
  const text = input.value.trim();
  if (!text) { showToast('Please write a comment first', 'error'); return; }
  if (!state.comments[postId]) state.comments[postId] = [];
  state.comments[postId].unshift({
    id: Date.now(),
    author: state.user.name,
    initials: getInitials(state.user.name),
    text,
    time: 'Just now'
  });
  // Update comment count
  const post = state.posts.find(p => p.id === postId);
  if (post) {
    const section = document.getElementById(`comments-${postId}`);
    section.innerHTML = renderComments(postId);
  }
  saveToStorage();
  showToast('Comment posted!', 'success');
  // Update counter in card
  renderFeed();
  const el = document.getElementById(`comments-${postId}`);
  if (el) el.classList.add('open');
}

// ===== LIKES =====
function getLikedPosts() {
  try { return JSON.parse(localStorage.getItem('trixnews_likes') || '[]'); } catch(e) { return []; }
}

function isLiked(id) { return getLikedPosts().includes(id); }

function toggleLike(postId, btn) {
  const likes = getLikedPosts();
  const post = state.posts.find(p => p.id === postId);
  if (!post) return;
  if (likes.includes(postId)) {
    likes.splice(likes.indexOf(postId), 1);
    post.likes = Math.max(0, post.likes - 1);
    btn.classList.remove('liked');
    btn.innerHTML = `🤍 <span class="count">${post.likes}</span> Like`;
    showToast('Like removed', 'info');
  } else {
    likes.push(postId);
    post.likes++;
    btn.classList.add('liked');
    btn.innerHTML = `❤️ <span class="count">${post.likes}</span> Like`;
    showToast('Post liked! ❤️', 'success');
  }
  localStorage.setItem('trixnews_likes', JSON.stringify(likes));
  saveToStorage();
}

// ===== SAVE =====
function isSaved(id) { return state.savedPosts.includes(id); }

function toggleSave(postId, btn) {
  if (isSaved(postId)) {
    state.savedPosts = state.savedPosts.filter(id => id !== postId);
    btn.classList.remove('saved');
    btn.innerHTML = `📌 Save`;
    showToast('Post removed from saved', 'info');
  } else {
    state.savedPosts.push(postId);
    btn.classList.add('saved');
    btn.innerHTML = `🔖 Saved`;
    showToast('Post saved! 🔖', 'success');
  }
  saveToStorage();
}

// ===== POST DETAIL =====
function openPost(postId) {
  const post = state.posts.find(p => p.id === postId);
  if (!post) return;
  const detail = document.getElementById('post-detail');
  document.getElementById('post-detail-content').innerHTML = `
    <div class="post-detail-img">${post.image ? `<img src="${post.image}" alt="${post.title}">` : '📰'}</div>
    <span class="post-category">${post.category}</span>
    <h1>${post.title}</h1>
    <div class="post-meta" style="margin:0.75rem 0 1.5rem">
      <div class="post-author">
        <div class="avatar">${post.authorInitials}</div>
        ${post.author}
      </div>
      <span class="post-date">${formatDate(post.date)}</span>
    </div>
    <div class="post-detail-content">${post.content.replace(/\n\n/g, '</p><p>').replace(/^/, '<p>').replace(/$/, '</p>')}</div>
    <div class="post-actions" style="margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid var(--border)">
      <button class="action-btn ${isLiked(post.id) ? 'liked' : ''}" onclick="toggleLikeById(${post.id})">
        ${isLiked(post.id) ? '❤️' : '🤍'} <span id="detail-likes">${post.likes}</span> Likes
      </button>
      <button class="action-btn ${isSaved(post.id) ? 'saved' : ''}" onclick="toggleSaveById(${post.id})">
        ${isSaved(post.id) ? '🔖' : '📌'} ${isSaved(post.id) ? 'Saved' : 'Save'}
      </button>
      <button class="btn btn-ghost btn-sm" onclick="closePost()">← Back to Feed</button>
      ${canEdit() ? `<button class="btn btn-outline btn-sm" onclick="closePost();editPost(${post.id})">✏ Edit</button>` : ''}
    </div>
    <div style="margin-top:1.5rem">
      ${renderComments(post.id)}
    </div>
  `;
  showPage('detail');
}

function closePost() { showPage('feed'); }

function toggleLikeById(postId) {
  const btn = document.querySelector('#post-detail-content .action-btn');
  toggleLike(postId, btn);
}

function toggleSaveById(postId) {
  const btns = document.querySelectorAll('#post-detail-content .action-btn');
  toggleSave(postId, btns[1]);
}

// ===== CREATE / EDIT POST =====
function openCreatePost() {
  if (!state.user) { showToast('Please login to create a post', 'info'); showPage('login'); return; }
  state.editingPost = null;
  document.getElementById('post-modal-title').textContent = 'Create New Post';
  document.getElementById('post-form').reset();
  document.getElementById('post-id-hidden').value = '';
  openModal('post-modal');
}

function editPost(postId) {
  if (!canEdit()) { showToast('Insufficient permissions', 'error'); return; }
  const post = state.posts.find(p => p.id === postId);
  if (!post) return;
  state.editingPost = postId;
  document.getElementById('post-modal-title').textContent = 'Edit Post';
  document.getElementById('post-id-hidden').value = post.id;
  document.getElementById('post-title-input').value = post.title;
  document.getElementById('post-category-input').value = post.category;
  document.getElementById('post-excerpt-input').value = post.excerpt;
  document.getElementById('post-content-input').value = post.content;
  document.getElementById('post-published-input').checked = post.published;
  openModal('post-modal');
}

function submitPost() {
  const title = document.getElementById('post-title-input').value.trim();
  const category = document.getElementById('post-category-input').value;
  const excerpt = document.getElementById('post-excerpt-input').value.trim();
  const content = document.getElementById('post-content-input').value.trim();
  const published = document.getElementById('post-published-input').checked;
  const editId = document.getElementById('post-id-hidden').value;

  if (!title || !excerpt || !content) { showToast('Please fill all required fields', 'error'); return; }

  if (editId) {
    const idx = state.posts.findIndex(p => p.id == editId);
    if (idx !== -1) {
      state.posts[idx] = { ...state.posts[idx], title, category, excerpt, content, published };
      showToast('Post updated successfully!', 'success');
    }
  } else {
    const post = {
      id: Date.now(),
      title, category, excerpt, content, published,
      author: state.user.name,
      authorInitials: getInitials(state.user.name),
      date: new Date().toISOString().split('T')[0],
      likes: 0, comments: 0, image: null
    };
    state.posts.unshift(post);
    showToast('Post created successfully! 🎉', 'success');
  }

  closeModal('post-modal');
  saveToStorage();
  renderFeed();
  renderAdminPanel();
  renderSidebar();
  renderHero();
}

// ===== DELETE POST =====
function deletePost(postId) {
  if (!confirm('Delete this post? This cannot be undone.')) return;
  state.posts = state.posts.filter(p => p.id !== postId);
  saveToStorage();
  renderFeed();
  renderAdminPanel();
  renderSidebar();
  renderHero();
  showToast('Post deleted', 'info');
  if (state.currentPage === 'detail') showPage('feed');
}

// ===== SIDEBAR =====
function renderSidebar() {
  // Trending
  const trending = [...state.posts].filter(p => p.published).sort((a,b) => b.likes - a.likes).slice(0,5);
  document.getElementById('trending-list').innerHTML = trending.map((p,i) => `
    <div class="trending-item" onclick="openPost(${p.id})">
      <span class="trend-num">0${i+1}</span>
      <div>
        <div class="trend-title">${p.title}</div>
        <span class="post-date">${formatDate(p.date)}</span>
      </div>
    </div>
  `).join('');

  // Tags
  document.getElementById('tags-cloud').innerHTML = CATEGORIES.slice(1).map(c => `
    <span class="tag ${state.filterCategory === c.toLowerCase() ? 'active' : ''}" onclick="filterByCategory('${c.toLowerCase()}')">${c}</span>
  `).join('');
}

function filterByCategory(cat) {
  state.filterCategory = cat;
  showPage('feed');
  renderFeed();
  renderSidebar();
}

// ===== ADMIN PANEL =====
function renderAdminPanel() {
  const pub = state.posts.filter(p => p.published).length;
  const draft = state.posts.filter(p => !p.published).length;
  const totalLikes = state.posts.reduce((a,p) => a + p.likes, 0);
  const totalComments = Object.values(state.comments).reduce((a,c) => a + c.length, 0);

  document.getElementById('stat-posts').textContent = state.posts.length;
  document.getElementById('stat-pub').textContent = pub;
  document.getElementById('stat-likes').textContent = totalLikes;
  document.getElementById('stat-comments').textContent = totalComments;

  // Posts table
  document.getElementById('admin-posts-tbody').innerHTML = state.posts.map(post => `
    <tr>
      <td><strong>${post.title.substring(0,40)}${post.title.length > 40 ? '...' : ''}</strong></td>
      <td><span class="post-category">${post.category}</span></td>
      <td>${post.author}</td>
      <td>${formatDate(post.date)}</td>
      <td>${post.likes}</td>
      <td><span class="badge ${post.published ? 'badge-pub' : 'badge-draft'}">${post.published ? 'Published' : 'Draft'}</span></td>
      <td>
        <div style="display:flex;gap:4px">
          <button class="btn btn-outline btn-sm" onclick="editPost(${post.id})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deletePost(${post.id})">Delete</button>
          <button class="btn btn-ghost btn-sm" onclick="openPost(${post.id})">View</button>
        </div>
      </td>
    </tr>
  `).join('');

  // Users table
  document.getElementById('admin-users-tbody').innerHTML = state.users.map(u => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:0.5rem">
          <div class="avatar">${getInitials(u.name)}</div>
          <strong>${u.name}</strong>
        </div>
      </td>
      <td>${u.email}</td>
      <td><span class="badge ${u.role === 'admin' ? 'badge-admin' : 'badge-user'}">${u.role}</span></td>
      <td>${u.joined}</td>
      <td>
        ${u.id !== 1 ? `<button class="btn btn-danger btn-sm" onclick="deleteUser(${u.id})">Remove</button>` : '<span style="color:var(--text-light);font-size:0.75rem">Protected</span>'}
      </td>
    </tr>
  `).join('');
}

function deleteUser(userId) {
  if (!confirm('Remove this user?')) return;
  state.users = state.users.filter(u => u.id !== userId);
  saveToStorage();
  renderAdminPanel();
  showToast('User removed', 'info');
}

// ===== AUTH =====
function login() {
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const user = state.users.find(u => u.email === email && u.password === password);
  if (!user) { showToast('Invalid email or password', 'error'); return; }
  state.user = user;
  saveToStorage();
  renderNavbar();
  showToast(`Welcome back, ${user.name.split(' ')[0]}! 👋`, 'success');
  showPage('feed');
}

function register() {
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const password = document.getElementById('reg-password').value;
  if (!name || !email || !password) { showToast('Please fill all fields', 'error'); return; }
  if (state.users.find(u => u.email === email)) { showToast('Email already registered', 'error'); return; }
  if (password.length < 6) { showToast('Password must be at least 6 characters', 'error'); return; }
  const user = {
    id: Date.now(), name, email, password,
    role: 'user',
    joined: new Date().toISOString().split('T')[0]
  };
  state.users.push(user);
  state.user = user;
  saveToStorage();
  renderNavbar();
  renderAdminPanel();
  showToast(`Welcome to TRIX News, ${name.split(' ')[0]}! 🎉`, 'success');
  showPage('feed');
}

function logout() {
  state.user = null;
  saveToStorage();
  renderNavbar();
  showToast('Logged out. See you soon!', 'info');
  showPage('feed');
}

// ===== SAVED POSTS =====
function renderSavedPosts() {
  const saved = state.posts.filter(p => state.savedPosts.includes(p.id));
  document.getElementById('saved-posts-list').innerHTML = saved.length
    ? saved.map(post => `
      <div class="post-card">
        <div class="post-body">
          <div class="post-meta">
            <div class="post-author"><div class="avatar">${post.authorInitials}</div>${post.author}</div>
            <span class="post-category">${post.category}</span>
          </div>
          <h2 onclick="openPost(${post.id})">${post.title}</h2>
          <p class="excerpt">${post.excerpt}</p>
          <div class="post-actions">
            <button class="action-btn saved" onclick="toggleSave(${post.id}, this)">🔖 Remove</button>
            <a class="read-more" onclick="openPost(${post.id})">Read more →</a>
          </div>
        </div>
      </div>
    `).join('')
    : `<div class="empty-state"><div class="icon">📌</div>No saved posts yet. Save posts from the feed!</div>`;
}

// ===== PAGE NAVIGATION =====
function showPage(page) {
  state.currentPage = page;
  document.getElementById('feed-view').style.display = 'none';
  document.getElementById('detail-view').style.display = 'none';
  document.getElementById('admin-view').style.display = 'none';
  document.getElementById('login-view').style.display = 'none';
  document.getElementById('register-view').style.display = 'none';
  document.getElementById('saved-view').style.display = 'none';

  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));

  switch(page) {
    case 'feed':
      document.getElementById('feed-view').style.display = 'block';
      document.querySelector('[data-page="feed"]')?.classList.add('active');
      renderFeed();
      break;
    case 'detail':
      document.getElementById('detail-view').style.display = 'block';
      break;
    case 'admin':
      if (!state.user || (state.user.role !== 'admin' && state.user.role !== 'editor')) {
        showToast('Admin access required', 'error'); showPage('login'); return;
      }
      document.getElementById('admin-view').style.display = 'block';
      document.querySelector('[data-page="admin"]')?.classList.add('active');
      renderAdminPanel();
      break;
    case 'login':
      document.getElementById('login-view').style.display = 'flex';
      break;
    case 'register':
      document.getElementById('register-view').style.display = 'flex';
      break;
    case 'saved':
      document.getElementById('saved-view').style.display = 'block';
      document.querySelector('[data-page="saved"]')?.classList.add('active');
      renderSavedPosts();
      break;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== MODALS =====
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// ===== TOAST =====
function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  toast.textContent = `${icons[type] || ''} ${msg}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3100);
}

// ===== HELPERS =====
function getInitials(name) {
  return name.split(' ').slice(0,2).map(w => w[0]).join('').toUpperCase();
}

function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString('en-NG', { day:'numeric', month:'short', year:'numeric' });
  } catch(e) { return dateStr; }
}

function canEdit() {
  return state.user && (state.user.role === 'admin' || state.user.role === 'editor');
}

// ===== SEARCH =====
function handleSearch(q) {
  state.searchQuery = q;
  renderFeed();
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
  // Dark toggle
  document.getElementById('dark-toggle').addEventListener('click', toggleTheme);

  // Search
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    let debounce;
    searchInput.addEventListener('input', e => {
      clearTimeout(debounce);
      debounce = setTimeout(() => handleSearch(e.target.value), 300);
    });
  }

  // Close modal on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });

  // Keyboard: Escape closes modals
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
    }
  });

  // Enter on login form
  document.getElementById('login-password')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') login();
  });
}

// ===== START =====
document.addEventListener('DOMContentLoaded', init);
