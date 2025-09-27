document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    // Smooth scroll into view
    targetSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
});



document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        targetScroll = document.querySelector(this.getAttribute('href')).offsetTop;
        smoothScroll();
    });
});

function toggleNavbar() {
  var navbarMenu = document.getElementById("navbarMenu");
  navbarMenu.classList.toggle("show");}



const webinarDate = new Date("January 30, 2026 10:00:00").getTime();

    // Update the countdown every 1 second
    const countdownTimer = setInterval(() => {
      const now = new Date().getTime();
      const timeLeft = webinarDate - now;

      if (timeLeft <= 0) {
        clearInterval(countdownTimer);
        document.getElementById("countdown").innerHTML = "The webinar has started!";
      } else {
        // Calculate time left
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24)); 
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        // Display the countdown
        document.getElementById("countdown").innerHTML = `
          <span><span class="number">${days}</span><span class="unit">DAYS</span></span> 
          <span><span class="number">${hours}</span><span class="unit">HOURS</span></span>
          <span><span class="number">${minutes}</span><span class="unit">MINUTES</span></span>
          <span><span class="number">${seconds}</span><span class="unit">SECONDS</span></span>
        `;
      }
    }, 1000);


    $(document).ready(function() {
      $('.accordion-header').click(function() {
          if ($(this).next('.accordion-content').is(':visible')) {
              $(this).next('.accordion-content').slideUp();
          } else {
              $('.accordion-content').slideUp();
              $(this).next('.accordion-content').slideDown();
          }
      });
  });
  