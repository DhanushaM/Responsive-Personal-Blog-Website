// Demo professional posts
const demoPosts = [
  {
    title: "Top 5 JavaScript Frameworks in 2025",
    content: "JavaScript continues to dominate web development. In 2025, frameworks like React, Vue, Angular, Svelte, and Solid.js are leading the pack. React remains popular due to its component-based architecture, while Svelte and Solid.js are gaining attention for their speed and simplicity. Developers should explore these frameworks based on project needs and performance considerations.",
    category: "Tech"
  },
  {
    title: "Effective Study Habits for Students",
    content: "Students often struggle to retain information and stay productive. Techniques like Pomodoro, spaced repetition, active recall, and taking handwritten notes significantly improve memory retention. Additionally, maintaining a structured timetable and eliminating distractions can enhance learning efficiency and reduce stress.",
    category: "Education"
  },
  {
    title: "10 Tips for a Healthy Lifestyle",
    content: "Living a balanced and healthy life requires consistent effort. Prioritize nutritious meals, exercise regularly, get adequate sleep, and practice mindfulness. Avoid prolonged screen time and ensure hydration throughout the day. Integrating small positive habits gradually leads to sustainable wellness.",
    category: "Lifestyle"
  },
  {
    title: "The Rise of AI in Everyday Life",
    content: "Artificial Intelligence is transforming industries such as healthcare, finance, transportation, and education. Smart assistants, predictive analytics, and autonomous systems are increasingly common. Understanding AI applications and ethics is crucial for developers, businesses, and society at large.",
    category: "Tech"
  },
  {
    title: "Mastering Online Learning",
    content: "Online learning is flexible but requires self-discipline. Active engagement through quizzes, discussions, and projects helps retain knowledge. Setting clear goals, tracking progress, and utilizing credible resources can maximize the effectiveness of e-learning platforms.",
    category: "Education"
  },
  {
    title: "Mindful Living for Busy Professionals",
    content: "Stress management is vital for a productive life. Mindfulness techniques, meditation, and regular breaks reduce anxiety. Creating boundaries between work and personal life improves mental health, focus, and overall satisfaction.",
    category: "Lifestyle"
  }
];

// Load posts from localStorage or set demo
let posts = JSON.parse(localStorage.getItem("posts")) || demoPosts;

// DOM elements
const postsContainer = document.getElementById("postsContainer");
const postForm = document.getElementById("postForm");
const postFormSection = document.getElementById("postFormSection");
const toggleFormBtn = document.getElementById("toggleForm");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// Save posts
function savePosts() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

// Render posts
function renderPosts() {
  postsContainer.innerHTML = "";

  const searchQuery = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  posts.forEach((post, index) => {
    if (
      (selectedCategory === "all" || post.category === selectedCategory) &&
      (post.title.toLowerCase().includes(searchQuery) ||
        post.content.toLowerCase().includes(searchQuery))
    ) {
      const postCard = document.createElement("div");
      postCard.classList.add("post");

      postCard.innerHTML = `
        <h3>${post.title}</h3>
        <span class="category">${post.category}</span>
        <p class="content">${post.content.substring(0, 150)}...</p>
        <span class="read-more" data-index="${index}">Read More</span>
        <span class="delete-btn" data-index="${index}">Delete</span>
      `;

      postsContainer.appendChild(postCard);
    }
  });

  attachReadMoreEvents();
  attachDeleteEvents();
}

// Read More functionality
function attachReadMoreEvents() {
  document.querySelectorAll(".read-more").forEach(btn => {
    btn.addEventListener("click", () => {
      const index = btn.getAttribute("data-index");
      const contentEl = btn.previousElementSibling;

      if (btn.innerText === "Read More") {
        contentEl.innerText = posts[index].content;
        btn.innerText = "Show Less";
      } else {
        contentEl.innerText = posts[index].content.substring(0, 150) + "...";
        btn.innerText = "Read More";
      }
    });
  });
}

// Delete post
function attachDeleteEvents() {
  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const index = btn.getAttribute("data-index");
      if (confirm("Are you sure you want to delete this post?")) {
        posts.splice(index, 1);
        savePosts();
        renderPosts();
      }
    });
  });
}

// Handle form submit
postForm.addEventListener("submit", e => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const content = document.getElementById("content").value.trim();
  const category = document.getElementById("category").value;

  if (title && content && category) {
    posts.unshift({ title, content, category });
    savePosts();
    renderPosts();
    postForm.reset();
    postFormSection.classList.add("hidden");
  }
});

// Toggle form
toggleFormBtn.addEventListener("click", () => {
  postFormSection.classList.toggle("hidden");
});

// Search + Filter
searchInput.addEventListener("input", renderPosts);
categoryFilter.addEventListener("change", renderPosts);

// Initial render
renderPosts();
