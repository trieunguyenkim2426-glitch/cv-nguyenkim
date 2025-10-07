// Hiệu ứng hiện dần các section
document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".section");
    sections.forEach((sec, i) => {
      setTimeout(() => sec.classList.add("visible"), i * 150);
    });
  
    // Nếu ảnh không load được thì hiển thị placeholder
    const avatar = document.getElementById("avatarImg");
    avatar.addEventListener("error", () => {
      avatar.src =
        "data:image/svg+xml;utf8," +
        encodeURIComponent(
          `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'>
             <rect width='100%' height='100%' fill='#f0f6ff'/>
             <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle'
             fill='#7aa7ff' font-family='Arial' font-size='20'>No Image</text>
           </svg>`
        );
    });
  });
  