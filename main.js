document.addEventListener('DOMContentLoaded', function () {
  if (document.getElementById('typed-text')) {
    const typed = new Typed('#typed-text', {
      strings: ['Developer.&nbsp;', '', 'Designer.&nbsp;', ''],
      typeSpeed: 20,
      backSpeed: 20,
      loop: true,
      smartBackspace: true,
    });
  }
});
