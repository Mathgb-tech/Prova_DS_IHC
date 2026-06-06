window.toggleDropdown = function(li) {
  const isOpen = li.classList.contains('open');
  document.querySelectorAll('header ul li').forEach(l => l.classList.remove('open'));
  if (!isOpen) li.classList.add('open');
}