// js/style.js

// 다크모드 토글
const darkModeToggle = document.getElementById('darkModeToggle');

window.addEventListener('load', () => {
  const isDark = localStorage.getItem('darkMode') === 'enabled';
  document.body.classList.toggle('dark-mode', isDark);
  darkModeToggle.textContent = isDark ? '☀️' : '🌙';
});

darkModeToggle.addEventListener('click', () => {
  const isDarkMode = document.body.classList.toggle('dark-mode');
  localStorage.setItem('darkMode', isDarkMode ? 'enabled' : 'disabled');
  darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
});

// 햄버거 메뉴 토글
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// 네비게이션 항목 클릭 시 메뉴 닫기 (모바일 UX 개선)
document.querySelectorAll('#navMenu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// 스크롤 시 헤더 배경 고정 효과
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// AOS 초기화 (스크롤 애니메이션)
AOS.init({
  duration: 800,
  once: true,
});
