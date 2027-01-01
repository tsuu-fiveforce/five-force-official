document.addEventListener("DOMContentLoaded", () => {
  // キャラクターカードのクリック＆Enter/Spaceキーで遷移
  const cards = document.querySelectorAll(".char-card[data-href]");

  cards.forEach((card) => {
    const moveToDetail = () => {
      const href = card.getAttribute("data-href");
      if (href) {
        window.location.href = href;
      }
    };

    card.addEventListener("click", moveToDetail);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        moveToDetail();
      }
    });
  });

  // サイドバーのアクティブ表示切り替え
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
});
