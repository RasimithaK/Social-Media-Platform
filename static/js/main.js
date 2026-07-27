document.addEventListener('DOMContentLoaded', () => {
  // Dark/Light Theme Toggle
  const themeToggleBtn = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('socialgram-theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('socialgram-theme', theme);
    });
  }

  // Like Button AJAX
  document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const postId = btn.dataset.postId;
      try {
        const response = await fetch(`/post/${postId}/like/`, {
          method: 'POST',
          headers: {
            'X-CSRFToken': getCookie('csrftoken'),
            'X-Requested-With': 'XMLHttpRequest'
          }
        });
        const data = await response.json();
        const icon = btn.querySelector('i');
        const countSpan = btn.querySelector('.like-count');

        if (data.liked) {
          btn.classList.add('liked');
          icon.classList.remove('bi-heart');
          icon.classList.add('bi-heart-fill');
        } else {
          btn.classList.remove('liked');
          icon.classList.remove('bi-heart-fill');
          icon.classList.add('bi-heart');
        }
        if (countSpan) countSpan.textContent = data.likes_count;
        icon.classList.add('animate-heart');
        setTimeout(() => icon.classList.remove('animate-heart'), 300);
      } catch (err) {
        console.error('Like error:', err);
      }
    });
  });

  // Follow Button AJAX
  document.querySelectorAll('.follow-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const username = btn.dataset.username;
      try {
        const response = await fetch(`/accounts/follow/${username}/`, {
          method: 'POST',
          headers: {
            'X-CSRFToken': getCookie('csrftoken'),
            'X-Requested-With': 'XMLHttpRequest'
          }
        });
        const data = await response.json();
        if (data.is_following) {
          btn.textContent = 'Following';
          btn.classList.replace('btn-primary', 'btn-outline-secondary');
        } else {
          btn.textContent = 'Follow';
          btn.classList.replace('btn-outline-secondary', 'btn-primary');
        }
        const followerCountSpan = document.getElementById('followers-count');
        if (followerCountSpan && data.followers_count !== undefined) {
          followerCountSpan.textContent = data.followers_count;
        }
      } catch (err) {
        console.error('Follow error:', err);
      }
    });
  });
});

function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.substring(0, name.length + 1) === (name + '=')) {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}
